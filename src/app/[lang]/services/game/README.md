# Services Game Development Page - Multilingual Implementation

This directory contains the multilingual game development page implementation with both server-side and client-side rendering options.

## Files

- `page.tsx` - Main page that uses client-side rendering
- `game-page-client.tsx` - Client-side component with dictionary support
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
import GamePageClient from "./game-page-client";

// To this (create a server component)
import GamePageServer from "./game-page-server";

// And update the return statement
return <GamePageServer lang={lang} />;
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
  "servicesGame": {
    "hero": {
      "title": "Immersive, Engaging, and Market Ready Game Development",
      "description": "At Novagates, we bring your gaming vision to life with cutting-edge design, engaging gameplay, and powerful technology.",
      "characters": [
        {
          "name": "Cyberpunk Character"
        },
        {
          "name": "Futuristic Warrior"
        },
        {
          "name": "Tech Warrior"
        }
      ]
    },
    "features": [
      {
        "number": "01",
        "title": "Custom Architecture",
        "description": "Built around your specific business workflows and technology stack.",
        "color": "text-blue-400"
      },
      {
        "number": "02",
        "title": "High Performance",
        "description": "Built to deliver speed, reliability, and scalability, so your applications perform flawlessly.",
        "color": "text-green-400"
      },
      {
        "number": "03",
        "title": "API-First Approach",
        "description": "Seamlessly connect with mobile apps, web platforms, and third-party services.",
        "color": "text-purple-400"
      },
      {
        "number": "04",
        "title": "Future-Ready Scalability",
        "description": "Handle growth without worrying about downtime or slow performance.",
        "color": "text-pink-400"
      }
    ],
    "applicationSolutions": {
      "title": "Application Solutions We Deliver",
      "subtitle": "From enterprise solutions to consumer apps, we cover every domain",
      "solutions": [
        {
          "title": "Web Apps",
          "description": "Modern web applications with cutting-edge technology",
          "color": "text-red-400"
        },
        {
          "title": "Mobile Games",
          "description": "Engaging mobile gaming experiences",
          "color": "text-pink-400"
        },
        {
          "title": "AR & VR",
          "description": "Immersive augmented and virtual reality solutions",
          "color": "text-blue-400"
        }
      ]
    },
    "developmentLifecycle": {
      "title": "Application Development Lifecycle",
      "subtitle": "From concept to launch, we're ready to turn your vision into a fully functional app",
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
      "description": "From concept to launch, we're ready to turn your vision into a fully functional app",
      "button": "Start My App Project"
    }
  }
}
```

## Customization

To add more languages:
1. Add the new locale to `src/i18n-config.ts`
2. Create a new dictionary file in `src/dictionaries/`
3. Add the game development page translations following the same structure

## Notes

- All text content is exactly the same as the original implementation
- The design and layout remain unchanged
- Both implementations support the same features and styling
- The client-side version includes a loading state for better UX
