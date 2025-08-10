# AllUniversity - Educational Platform for Moroccan Universities

## Overview

AllUniversity is a multilingual educational platform designed to provide free access to university courses and textbooks from Moroccan universities. The platform serves students across multiple academic levels (licence, master's, doctorate) and fields of study including Mathematics, Computer Science, Physics, Chemistry, Biology, and Geology. The application features a modern, responsive web interface with support for both English and French languages, offering comprehensive course browsing, material access, and university information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, modern UI
- **State Management**: TanStack Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds
- **Theme System**: Context-based theme provider supporting light/dark modes
- **Internationalization**: Custom context-based language provider for English/French support

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with structured endpoints for universities, courses, and materials
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Request Logging**: Custom middleware for API request/response logging
- **Development**: Hot module replacement with Vite integration for seamless development

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon serverless PostgreSQL for scalable cloud database
- **Schema Management**: Drizzle-kit for migrations and schema management
- **Development Storage**: In-memory storage implementation for development/testing
- **Connection Management**: Environment-based database URL configuration

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Security**: CORS-enabled API with credential support for secure cross-origin requests
- **Access Control**: Public access model aligned with educational mission of free content

### Component Architecture
- **UI Components**: Radix UI primitives with custom styling via shadcn/ui
- **Layout**: Responsive design with mobile-first approach
- **Navigation**: Sticky header with smooth scrolling and responsive menu
- **Content Display**: Card-based layout for courses with gradient backgrounds and material counts
- **Form Controls**: Comprehensive form components with validation support

### Development Workflow
- **Type Safety**: Shared TypeScript schemas between client and server
- **Code Quality**: ESLint and TypeScript strict mode for code consistency
- **Asset Management**: Vite-based asset pipeline with path aliases for clean imports
- **Environment Configuration**: Environment-based configuration for development and production

## External Dependencies

### Database and ORM
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe SQL query builder and ORM
- **Drizzle-kit**: Database migration and schema management tools

### UI and Styling
- **Radix UI**: Headless UI primitives for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind
- **Lucide React**: Icon library for consistent iconography

### State Management and HTTP
- **TanStack Query**: Server state management with caching and synchronization
- **Wouter**: Lightweight React router for single-page application navigation

### Development Tools
- **Vite**: Build tool and development server with HMR support
- **TypeScript**: Static type checking and modern JavaScript features
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins

### Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **Hookform Resolvers**: Integration between React Hook Form and Zod

### Additional Libraries
- **date-fns**: Date manipulation and formatting utilities
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx**: Conditional className utility for dynamic styling
- **nanoid**: URL-safe unique string ID generator