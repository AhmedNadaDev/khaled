# Services Website Development Page - Multilingual Implementation

This directory contains the multilingual website development page implementation with both server-side and client-side rendering options.

## Files

- `page.tsx` - Main page that uses client-side rendering
- `website-page-client.tsx` - Client-side component with dictionary support
- `README.md` - This documentation file

## Usage

### Client-Side Rendering (Default)
The main `page.tsx` uses client-side rendering with dictionary support. This provides:
- Dynamic language switching
- Better user experience with loading states
- Client-side interactivity

### Server-Side Rendering
To use server-side rendering, replace the import in `page.tsx`:

```tsx
// Change this line in page.tsx
import WebsitePageClient from "./website-page-client";

// To this (create a server component)
import WebsitePageServer from "./website-page-server";

// And update the return statement
return <WebsitePageServer lang={lang} />;
```

## Features

- **Multilingual Support**: English and Arabic translations
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Interactive Elements**: Hover effects and animations
- **Loading States**: Client-side loading indicator
- **SEO Friendly**: Server-side rendering option available

## Translation Structure

The translations are stored in the dictionaries:
- `src/dictionaries/en.json` - English translations
- `src/dictionaries/ar.json` - Arabic translations

### Translation Keys

```json
{
  "servicesWebsite": {
    "hero": {
      "title": "Powerful, Custom-Built Websites That Drive Results",
      "description": "Your website is more than just a digital address, it's the heart of your online presence.",
      "button": "Start My App Project"
    },
    "whyStandOut": {
      "title": "Why Our Website Development Stand Out",
      "features": [
        {
          "number": "01",
          "title": "Custom Architecture",
          "description": "Built around your specific business workflows and technology stack."
        },
        {
          "number": "02",
          "title": "Enterprise-Grade Security",
          "description": "Protect sensitive data with advanced encryption and compliance measures."
        },
        {
          "number": "03",
          "title": "API-First Approach",
          "description": "Seamlessly connect with mobile apps, web platforms, and third-party services."
        },
        {
          "number": "04",
          "title": "Future-Ready Scalability",
          "description": "Handle growth without worrying about downtime or slow performance."
        }
      ]
    },
    "applicationSolutions": {
      "title": "Application Solutions We Deliver",
      "subtitle": "From enterprise solutions to consumer apps, we cover every domain.",
      "solutions": [
        {
          "title": "Web Applications"
        },
        {
          "title": "AR/VR Applications"
        },
        {
          "title": "AI-Powered Applications"
        }
      ]
    },
    "developmentLifecycle": {
      "title": "Application Development Lifecycle",
      "steps": [
        {
          "number": "01",
          "title": "Discovery & Strategy",
          "description": "Define goals, features, and target audience."
        },
        {
          "number": "02",
          "title": "Design & Prototyping",
          "description": "Craft an interactive blueprint of the application."
        },
        {
          "number": "03",
          "title": "Development",
          "description": "Build with best-in-class frameworks and coding standards."
        },
        {
          "number": "04",
          "title": "Testing & Quality Assurance",
          "description": "Ensure smooth functionality and bug-free performance."
        },
        {
          "number": "05",
          "title": "Deployment",
          "description": "Launch on app stores, marketplaces, or internal systems."
        },
        {
          "number": "06",
          "title": "Support & Enhancement",
          "description": "Keep your app secure, updated, and competitive."
        }
      ]
    },
    "cta": {
      "title": "Let's Build Your Application Today",
      "description": "From concept to launch, we're ready to turn your vision into a fully functional app.",
      "button": "Start My App Project"
    },
    "growingWithNovagates": {
      "title": "Start Growing With Novagates",
      "description": "Novagates delivers cutting-edge solutions that are secure, scalable, and customer-focused.",
      "buttons": {
        "developerPortal": "Developer portal",
        "contactUs": "Contact Us"
      }
    }
  }
}
```

## Customization

To add more languages:
1. Add the new locale to `src/i18n-config.ts`
2. Create a new dictionary file in `src/dictionaries/`
3. Add the website development page translations following the same structure

## Notes

- All text content is exactly the same as the original implementation
- The design and layout remain unchanged
- Both implementations support the same features and styling
- The client-side version includes a loading state for better UX
