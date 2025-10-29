# DOB Performance Tracker

## Overview
A secure performance tracking application for DOB team members with monthly rankings and analytics. The application allows teams to track content performance, manage employee data, and monitor workflow progress.

## Tech Stack
- **Frontend**: React 18 with TypeScript, Vite
- **Backend**: Express.js with TypeScript
- **UI Framework**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query (React Query)
- **Routing**: Wouter
- **Data Storage**: LocalStorage (client-side)
- **External APIs**: YouTube Data API v3 (via googleapis)

## Project Structure
```
.
├── client/               # Frontend React application
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── components/  # UI components (shadcn/ui)
│   │   ├── contexts/    # React contexts (Auth)
│   │   ├── hooks/       # Custom React hooks
│   │   ├── lib/         # Utility functions
│   │   └── pages/       # Application pages/routes
│   └── index.html       # HTML entry point
├── server/              # Backend Express server
│   ├── index.ts         # Server entry point
│   ├── routes.ts        # API routes
│   ├── vite.ts          # Vite dev server setup
│   ├── youtube.ts       # YouTube API integration
│   └── storage.ts       # Storage interface
└── shared/              # Shared TypeScript types/schemas
    └── schema.ts        # Zod validation schemas

```

## Features
- **Authentication System**: Login with user ID and password
- **Performance Dashboard**: Track content performance with views, reach, and engagement
- **Voice Artist Portal**: Dedicated section for voice artists
- **Attendance Tracking**: Monitor team attendance
- **Work Flow Management**: Track content production workflow
- **Video Upload Time Tracking**: Monitor upload schedules
- **Employee Data Management**: Admin-only employee information
- **Jela Reporter Data**: Admin-only reporter data
- **Rankings**: Admin-only performance rankings
- **Admin Panel**: Administrative settings and controls
- **YouTube Integration**: Fetch video information via YouTube API

## Development Setup
1. Dependencies are managed via npm
2. TypeScript configuration is in `tsconfig.json`
3. Vite configuration is in `vite.config.ts`
4. Tailwind CSS configuration is in `tailwind.config.js`

## Running the Application
- **Development**: `npm run dev` (runs on port 5000)
- **Build**: `npm run build`
- **Preview**: `npm run preview`

## Deployment
- Configured for Replit Autoscale deployment
- Build step: `npm run build`
- Run command: `tsx server/index.ts`
- Serves both API and frontend on port 5000

## Environment Variables
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- YouTube API credentials are managed via Replit connectors

## Key Dependencies
- React, React DOM, React Router (wouter)
- Express.js
- TypeScript, tsx
- Vite, @vitejs/plugin-react
- Tailwind CSS, PostCSS, Autoprefixer
- Radix UI components
- TanStack Query
- Zod for validation
- googleapis for YouTube API
- xlsx for Excel export functionality

## Recent Changes (October 29, 2025)
- Created initial configuration files (package.json, tsconfig.json, vite.config.ts, tailwind.config.js)
- Installed all project dependencies
- Fixed TypeScript module resolution issues
- Updated server to use tsx instead of ts-node for better TypeScript support
- Fixed import.meta.dirname compatibility issues
- Configured Vite dev server with proper host settings (0.0.0.0:5000)
- Set up workflow for development server
- Configured deployment settings for Replit Autoscale
- Created .gitignore for Node.js project

## Notes
- The application uses localStorage for client-side data persistence
- YouTube API integration requires proper Replit connector setup
- Admin features require admin role authentication
- Hot Module Replacement (HMR) is enabled for development
