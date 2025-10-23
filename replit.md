# Campus Connect

## Overview

Campus Connect is a modern web application designed to streamline campus maintenance issue reporting and tracking. Built for the Genesis Hackathon 2025, it enables students to report campus problems (electricity, plumbing, cleaning, etc.), track their resolution status, and visualize issues on an interactive map. The platform aims to bridge the communication gap between students and maintenance teams through transparency and efficiency.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript
- Single-page application using Wouter for client-side routing
- Component-based architecture with reusable UI elements from shadcn/ui
- State management via React Query (@tanstack/react-query) for server state synchronization
- Form handling with React Hook Form and Zod validation
- Theme support (light/dark mode) via custom ThemeProvider

**UI Framework**: 
- Tailwind CSS for styling with custom design system
- Radix UI primitives for accessible component foundation
- Material Design principles with civic tech aesthetic
- Custom color palette focused on trust and efficiency

**Key Pages**:
- Home: Hero section with feature highlights
- Report Issue: Form for submitting new campus problems
- Map: Interactive Leaflet map showing geolocated issues
- Dashboard: Administrative view for tracking and resolving reports
- About: Team information

### Backend Architecture

**Server Framework**: Express.js with TypeScript
- RESTful API design pattern
- In-memory storage implementation (MemStorage class) for development
- Prepared for database migration via storage interface abstraction
- Middleware for JSON parsing, logging, and request timing
- File upload support configured via Multer (10MB limit)

**API Endpoints**:
- `GET /api/reports` - Retrieve all issue reports
- `GET /api/reports/:id` - Retrieve single report
- `POST /api/reports` - Create new report

**Data Validation**: 
- Schema-first approach using Zod
- Shared schemas between client and server (`@shared/schema.ts`)
- Type-safe validation for issue categories, priorities, and statuses

### Data Storage

**Current Implementation**: 
- In-memory storage using Map data structures
- Storage interface (IStorage) defines CRUD operations
- Sample data initialization for development/demo

**Database Schema Design** (via Drizzle ORM):
- Configured for PostgreSQL dialect
- Schema defined in `shared/schema.ts`
- Migration support via Drizzle Kit
- Neon serverless PostgreSQL integration ready

**Data Models**:
- IssueReport: Core entity with fields for student info, location, category, description, media attachments, priority, status, and geolocation
- User: Basic authentication entity (prepared but not fully implemented)

### External Dependencies

**Database & ORM**:
- Drizzle ORM for type-safe database queries
- @neondatabase/serverless for PostgreSQL connections
- connect-pg-simple for session management (prepared)

**UI Component Libraries**:
- Radix UI (@radix-ui/*) - Headless accessible components
- shadcn/ui component collection - Pre-built, customizable components
- Lucide React for icons

**Form & Validation**:
- React Hook Form for form state management
- Zod for runtime type validation
- @hookform/resolvers for Zod integration

**Mapping**:
- Leaflet - Interactive map rendering
- React Leaflet - React bindings for Leaflet

**Build & Development**:
- Vite - Frontend build tool and dev server
- esbuild - Backend bundling
- TypeScript compiler for type checking

**Utility Libraries**:
- date-fns for date manipulation
- clsx & tailwind-merge for conditional className handling
- nanoid for unique ID generation

**Development Tools** (Replit-specific):
- @replit/vite-plugin-runtime-error-modal
- @replit/vite-plugin-cartographer
- @replit/vite-plugin-dev-banner

### Authentication & Authorization

**Current State**: 
- User schema defined but authentication not implemented
- Session management dependencies installed (connect-pg-simple)
- Prepared for session-based authentication

**Future Implementation**: 
- Student authentication via roll number
- Admin role for maintenance staff
- Role-based access control for report management

### File Upload Strategy

**Configuration**:
- Multer middleware for multipart/form-data handling
- In-memory storage for development
- 10MB file size limit
- Support for images and videos as Base64 or file references

**Future Enhancement**: 
- Cloud storage integration (S3, Cloudinary, etc.)
- Image optimization and thumbnail generation

### Design System

**Typography**:
- Primary: Inter (Google Fonts)
- Headings: Poppins (Google Fonts)

**Color Scheme**:
- Primary: Blue (HSL 217 91% 60%) - Trust and official tone
- Status colors for visual feedback (success, warning, error, info)
- Neutral palette optimized for both light and dark modes

**Design Principles**:
- Trust & Transparency
- Efficiency First (minimal clicks)
- Actionable Design
- Professional yet approachable aesthetic