# MTY Innovation Website

A modern, beautiful website for MTY Innovation built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Beautiful UI Design**: Modern, clean interface with high contrast and readability
- **Complete Navigation**: All pages implemented with proper routing
- **Responsive Design**: Mobile-first approach with excellent mobile optimization
- **Performance Optimized**: Fast loading with Next.js App Router
- **Type Safe**: Built with TypeScript for better development experience

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Pages

- **Home**: Hero section with value propositions and KPIs
- **Solutions**: AI and data solutions overview
- **Products**: Product portfolio with status indicators
- **About**: Company information and team
- **Contact**: Contact form and office locations
- **Ventures**: Coming soon
- **Research**: Coming soon
- **Investors**: Coming soon
- **Careers**: Coming soon

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

To create a production build:

```bash
npm run build
npm start
```

## Design System

The website uses a custom design system with:

- **Colors**: Brand gradient (purple to pink), surface colors, and text hierarchy
- **Typography**: Space Grotesk for headings, Inter for body text
- **Components**: Card-based layouts with glass morphism effects
- **Animations**: Subtle hover effects and page transitions

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── about/
│   ├── contact/
│   ├── products/
│   └── ...
├── components/          # Reusable React components
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── Footer.tsx
│   └── ...
└── globals.css         # Global styles and Tailwind imports
```

## Contributing

1. Clone the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

© 2024 MTY Innovation. All rights reserved.
