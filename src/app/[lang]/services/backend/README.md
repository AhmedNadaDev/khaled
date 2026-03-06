# Services Backend Page - Multilingual Implementation

This directory contains the multilingual backend services page implementation with both server-side and client-side rendering options.

## Files

- `page.tsx` - Main page that uses client-side rendering
- `backend-page-client.tsx` - Client-side component with dictionary support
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
import BackendPageClient from "./backend-page-client";

// To this (create a server component)
import BackendPageServer from "./backend-page-server";

// And update the return statement
return <BackendPageServer lang={lang} />;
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
  "servicesBackend": {
    "hero": {
      "title": "Power Your Applications with a Strong, Scalable Core",
      "description": "Behind every smooth digital experience is a robust backend system that ensures performance, security, and reliability.",
      "button": "Start My App Project"
    },
    "whyStandOut": {
      "title": "Why Our Backend Systems Stand Out",
      "features": [...]
    },
    "applicationSolutions": {
      "title": "Application Solutions We Deliver",
      "subtitle": "From enterprise solutions to consumer apps, we cover every domain.",
      "solutions": [...]
    },
    "developmentLifecycle": {
      "title": "Application Development Lifecycle",
      "steps": [...]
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
3. Add the backend services page translations following the same structure

## Notes

- All text content is exactly the same as the original implementation
- The design and layout remain unchanged
- Both implementations support the same features and styling
- The client-side version includes a loading state for better UX
