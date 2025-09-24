# CineStream Movie Platform

## Overview

CineStream is a modern movie streaming and downloading platform built with a full-stack TypeScript architecture. The application provides users with the ability to browse, search, stream, and download movies with a Netflix-like interface. It features a comprehensive movie catalog with rich metadata, advanced search capabilities, and a responsive design optimized for various devices.

The platform is designed as a complete entertainment solution, offering both streaming and download functionalities with a focus on user experience and performance.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI components
- **Build Tool**: Vite for fast development and optimized production builds
- **Component System**: Radix UI primitives for accessible, unstyled components with custom styling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API architecture with clear endpoint structure
- **Data Storage**: In-memory storage with planned PostgreSQL integration via Drizzle ORM
- **Schema Management**: Drizzle ORM for type-safe database operations and migrations
- **Development Tools**: TSX for TypeScript execution and hot reloading

### Database Design
- **ORM**: Drizzle ORM with Zod schema validation
- **Database**: PostgreSQL (configured but using in-memory storage currently)
- **Schema**: Comprehensive movie schema with fields for metadata, media URLs, ratings, and categorization
- **Migration System**: Drizzle Kit for schema migrations and database management

### Component Architecture
- **Design System**: shadcn/ui components for consistent styling and behavior
- **Layout**: Responsive grid and flex layouts with mobile-first approach
- **Media Handling**: Custom video player component with full controls
- **State Management**: React Query for API state, local state for UI interactions
- **Error Handling**: Comprehensive error boundaries and loading states

### API Structure
- **Movies Endpoint**: CRUD operations for movie management
- **Search Functionality**: Advanced filtering by title, genre, year, featured status, and trending status
- **Media Streaming**: Video streaming endpoints with URL-based access
- **Download System**: Direct download links for offline viewing

### Authentication & Authorization
- **Current State**: No authentication system implemented
- **Future Considerations**: Designed to accommodate user authentication and role-based access control

### Performance Optimizations
- **Image Optimization**: Lazy loading and responsive images via Unsplash integration
- **Caching Strategy**: React Query for intelligent data caching and background updates
- **Bundle Optimization**: Vite's built-in optimizations for code splitting and tree shaking
- **Responsive Design**: Mobile-first approach with optimized layouts for all screen sizes

### Development Workflow
- **Hot Reloading**: Vite HMR for instant development feedback
- **Type Safety**: End-to-end TypeScript coverage from frontend to backend
- **Code Quality**: Consistent formatting and linting setup
- **Build Process**: Optimized production builds with ESBuild for backend

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless driver for database connectivity
- **drizzle-orm**: Type-safe ORM for database operations and query building
- **drizzle-kit**: Database migration and schema management tools

### Frontend UI Libraries
- **@radix-ui/react-***: Complete set of accessible, unstyled UI primitives including dialogs, dropdowns, navigation, and form components
- **@tanstack/react-query**: Powerful data synchronization and caching library for React
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx & tailwind-merge**: Utility libraries for conditional CSS classes

### Styling and Design
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **lucide-react**: Modern icon library with React components
- **date-fns**: Lightweight date manipulation library

### Development Tools
- **vite**: Next-generation frontend build tool
- **typescript**: Static type checking for JavaScript
- **express**: Minimal web framework for Node.js
- **wouter**: Minimalist routing library for React

### Form and Validation
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for React Hook Form
- **zod**: TypeScript-first schema validation library

### Media and Assets
- **Unsplash**: External image service for movie posters and backdrops
- **Google Fonts**: Web fonts for typography (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)

### Session and Security
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **nanoid**: Secure URL-friendly unique ID generator

### Replit-Specific Integrations
- **@replit/vite-plugin-***: Development tools for Replit environment including error overlay, cartographer, and dev banner