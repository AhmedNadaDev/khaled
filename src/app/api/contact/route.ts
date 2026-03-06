import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/server/db';

// Validation schema for contact form
const contactSchema = z.object({
  email: z.string().email('Invalid email format'),
  phone: z.string().min(1, 'Phone number is required'),
  countryCode: z.string().min(1, 'Country code is required'),
  inquiry: z.enum(['pricing', 'demo', 'integration', 'white-label', 'tailored', 'consultation', 'business', 'other'], {
    errorMap: () => ({ message: 'Invalid inquiry type' })
  }),
  companyName: z.string().min(1, 'Company name is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the form data
    const validatedData = contactSchema.parse(body);
    
    // Get client information
    const ipAddress = request.ip || request.headers.get('x-forwarded-for') || 'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';
    
    // Map inquiry string to enum
    const inquiryMap: Record<string, string> = {
      'pricing': 'PRICING',
      'demo': 'DEMO',
      'integration': 'INTEGRATION',
      'white-label': 'WHITE_LABEL',
      'tailored': 'TAILORED',
      'consultation': 'CONSULTATION',
      'business': 'BUSINESS',
      'other': 'OTHER'
    };
    
    // Save to database
    const contact = await db.contact.create({
      data: {
        email: validatedData.email,
        phone: validatedData.phone,
        countryCode: validatedData.countryCode,
        inquiry: inquiryMap[validatedData.inquiry] as any,
        companyName: validatedData.companyName,
        message: validatedData.message,
        ipAddress: ipAddress,
        userAgent: userAgent,
        source: 'website'
      }
    });

    // Log the contact form submission
    console.log('Contact form submission saved:', {
      id: contact.id,
      email: contact.email,
      company: contact.companyName,
      inquiry: contact.inquiry,
      timestamp: contact.createdAt,
    });

    // TODO: In production, you would also:
    // 1. Send email notification to admin
    // 2. Send auto-reply to user
    // 3. Integrate with CRM system
    // 4. Send Slack/Discord notification
    
    return NextResponse.json({
      success: true,
      message: 'Thank you for your message! We will get back to you soon.',
      data: {
        id: contact.id,
        submittedAt: contact.createdAt,
      }
    });

  } catch (error) {
    console.error('Contact form error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json({
        success: false,
        message: 'Please check your form data',
        errors: error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }))
      }, { status: 400 });
    }

    return NextResponse.json({
      success: false,
      message: 'Internal server error. Please try again later.'
    }, { status: 500 });
  }
}

// Handle CORS preflight requests
export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
