import { NextResponse } from 'next/server';

export function addCorsHeaders(response: NextResponse): NextResponse {
  // Add CORS headers
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');
  response.headers.set('Access-Control-Max-Age', '86400'); // 24 hours
  
  return response;
}

export function createCorsResponse(data: unknown, status = 200): NextResponse {
  const response = NextResponse.json(data, { status });
  return addCorsHeaders(response);
}

export function createCorsErrorResponse(error: string, status = 400): NextResponse {
  const response = NextResponse.json(
    { 
      success: false, 
      error: error 
    }, 
    { status }
  );
  return addCorsHeaders(response);
}

export function handleCorsPreflight(): NextResponse {
  const response = new NextResponse(null, { status: 200 });
  return addCorsHeaders(response);
}
