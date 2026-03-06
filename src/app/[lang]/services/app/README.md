# Services App Page - Multilingual Implementation

This directory contains the multilingual services app page implementation with both server-side and client-side rendering options.

## Files

- `page.tsx` - Main page that uses client-side rendering
- `services-app-page-client.tsx` - Client-side component with dictionary support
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
import ServicesAppPageClient from "./services-app-page-client";

// To this (create a server component)
import ServicesAppPageServer from "./services-app-page-server";

// And update the return statement
return <ServicesAppPageServer lang={lang} />;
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
  "servicesApp": {
    "hero": {
      "title": "Smart, Scalable, and UserCentric App Development",
      "description": "...",
      "button": "Start My App Project"
    },
    "whyStandOut": {
      "title": "Why Our App Development Stand Out",
      "features": [...]
    },
    "applicationSolutions": {
      "title": "Application Solutions We Deliver",
      "subtitle": "...",
      "solutions": [...]
    },
    "developmentLifecycle": {
      "title": "Application Development Lifecycle",
      "steps": [...]
    },
    "cta": {
      "title": "Let's Build Your Application Today",
      "description": "...",
      "button": "Start My App Project"
    },
    "growingWithNovagates": {
      "title": "Start Growing With Novagates",
      "description": "...",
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
3. Add the services app page translations following the same structure

## Notes

- All text content is exactly the same as the original implementation
- The design and layout remain unchanged
- Both implementations support the same features and styling
- The client-side version includes a loading state for better UX
