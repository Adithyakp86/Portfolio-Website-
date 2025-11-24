# Modern Portfolio Website

A clean, minimal, and modern portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- Responsive design that works on all devices
- Dark mode toggle
- Smooth scrolling navigation
- Animations with Framer Motion
- Reusable components
- Mobile-friendly layout

## Pages / Sections

1. **Home Section**
   - Hero section with name and tagline
   - Photo placeholder
   - Call-to-action buttons

2. **About Section**
   - Personal introduction
   - Skills showcase

3. **Projects Section**
   - Project cards with descriptions
   - Hover animations

4. **Experience / Achievements Section**
   - GSSoC participation
   - Hackathons
   - Internships placeholder

5. **Contact Section**
   - Contact form
   - Social links

## Technologies Used

- React + Vite
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- React Scroll (smooth scrolling)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd portfolio-website
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

### Deployment

#### Deploy to Netlify

1. Push your code to a GitHub repository
2. Sign in to Netlify
3. Click "New site from Git"
4. Select your repository
5. Set the build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

#### Deploy to Vercel

1. Push your code to a GitHub repository
2. Sign in to Vercel
3. Click "New Project"
4. Import your Git repository
5. Set the build settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
6. Click "Deploy"

## Folder Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── SkillTag.tsx
│   ├── ProjectCard.tsx
│   └── Footer.tsx
├── App.tsx
└── main.ts
```

## Customization

To customize the portfolio with your own information:

1. Update the content in `src/App.tsx`
2. Modify the project data in the `projects` array
3. Update the skills in the `skills` array
4. Replace placeholder images with your own
5. Update social media links

## Learn More

- [React Documentation](https://reactjs.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Framer Motion Documentation](https://www.framer.com/motion/)