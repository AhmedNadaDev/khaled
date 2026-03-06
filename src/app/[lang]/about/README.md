# About Page - Multilingual Implementation

This directory contains the multilingual about page implementation with both server-side and client-side rendering options.

## Files

- `page.tsx` - Main page that uses client-side rendering
- `about-page-client.tsx` - Client-side component with useDictionary hook
- `about-page-server.tsx` - Server-side only component
- `README.md` - This documentation file

## Usage

### Client-Side Rendering (Default)
The main `page.tsx` uses client-side rendering with the `useDictionary` hook. This provides:
- Dynamic language switching
- Better user experience with loading states
- Client-side interactivity

### Server-Side Rendering
To use server-side rendering, replace the import in `page.tsx`:

```tsx
// Change this line in page.tsx
import AboutPageClient from "./about-page-client";

// To this
import AboutPageServer from "./about-page-server";

// And update the return statement
return <AboutPageServer lang={lang} />;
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
  "about": {
    "hero": {
      "title": "Novagates",
      "subtitle": "Where Smart Commerce Meets Future-Ready Technologies",
      "description": "..."
    },
    "story": { ... },
    "mission": { ... },
    "vision": { ... },
    "coreValues": { ... },
    "team": { ... },
    "whyNovagates": { ... },
    "cta": { ... }
  }
}
```

## Customization

To add more languages:
1. Add the new locale to `src/i18n-config.ts`
2. Create a new dictionary file in `src/dictionaries/`
3. Add the about page translations following the same structure

## Notes

- All text content is exactly the same as the original implementation
- The design and layout remain unchanged
- Both implementations support the same features and styling
- The client-side version includes a loading state for better UX

