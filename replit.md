# Bhuvaneshwari Hotel Booking Mobile Web App

## Overview

This is a modern, mobile-first hotel booking web application for Bhuvaneshwari hotel designed for browsing rooms, checking availability, and contacting the hotel directly via phone or WhatsApp. The application emphasizes visual storytelling through high-quality imagery, intuitive navigation, and a seamless user experience without requiring user authentication. Built with React, Express, and designed with a premium hospitality aesthetic inspired by platforms like Airbnb and Booking.com.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

**October 29, 2025 - Privacy Policy Update and Email Change**
- Replaced Privacy Policy with comprehensive legal text while maintaining "No Data Collection" banner
- Updated contact email to: bhuvaneshwarihotel2026@gmail.com across all pages
- Privacy Policy now includes full legal framework with definitions and user rights
- Last updated date changed to October 29, 2025

**October 24, 2025 - Contact Information Updates and Button Fixes**
- Updated all contact information throughout the application:
  - Phone number changed to +91 9945779967
  - Address updated to: 98, CBI Road, Lakshmi Block, 10th Cross, Mangalagiri RT Nagar Post, Bengaluru
- Fixed Call and WhatsApp buttons on Contact and Rooms pages:
  - Converted from onClick handlers to anchor tags (`<a>` with `href`) for better mobile compatibility
  - Used shadcn/ui Button's `asChild` prop pattern for proper semantic HTML
  - Ensures tel: and wa.me: protocols work correctly even in iframe/webview contexts
- Updated contact details across Contact, About, and Privacy Policy pages
- Server storage (hotelInfo) updated with new contact information

**October 24, 2025 - Replit Environment Setup**
- Successfully imported GitHub project and configured for Replit environment
- Installed all project dependencies (478 packages)
- Verified Vite dev server configuration with `allowedHosts: true` for Replit proxy compatibility
- Confirmed server binding to `0.0.0.0:5000` as required by Replit
- Configured deployment settings using autoscale target with build and production run commands
- Added Express static file serving for /attached_assets to fix image display
- Created comprehensive Privacy Policy page with no data collection statement and children's policy
- Completed full rebranding from "Luxury Haven" to "Bhuvaneshwari hotel"
- Application successfully running with all features functional

## System Architecture

### Frontend Architecture

**Framework & Build Tools:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (no React Router dependency)

**UI Component System:**
- shadcn/ui component library (New York style) for consistent, accessible UI components
- Radix UI primitives for headless, accessible component foundations
- Tailwind CSS for utility-first styling with custom design tokens
- Mobile-first responsive design with bottom navigation pattern
- Custom CSS variables for theming (light/dark mode support built into design system)

**State Management:**
- TanStack Query (React Query) for server state management, caching, and data fetching
- React Hook Form with Zod validation for form state and validation
- Local component state with React hooks for UI state

**Design System:**
- Custom Tailwind configuration with extended spacing, border radius, and color tokens
- Typography system using Inter (primary) and Playfair Display (secondary) fonts
- Consistent spacing scale using Tailwind units (2, 4, 6, 8, 12, 16, 20)
- Mobile viewport optimized with safe-area considerations for iOS devices

### Backend Architecture

**Server Framework:**
- Express.js for REST API server
- Node.js runtime with ESM module system
- TypeScript for type safety across the stack

**API Design:**
- RESTful endpoints for rooms and availability data
- Simple GET-only API (no authentication/authorization required)
- JSON responses with consistent error handling
- Endpoints:
  - `GET /api/rooms` - Fetch all rooms
  - `GET /api/rooms/:id` - Fetch single room by ID
  - `GET /api/rooms/category/:category` - Fetch rooms by category
  - `GET /api/availability` - Fetch availability with year/month query params

**Data Layer:**
- In-memory storage implementation (`MemStorage` class) for development/demo
- Drizzle ORM configured for PostgreSQL (via Neon serverless driver)
- Schema-first design with Zod for validation and type inference
- Shared schema definitions between client and server via `@shared` path alias

**Development Setup:**
- Vite middleware integration for SSR-ready development
- Custom logging middleware for request/response tracking
- Hot module replacement in development mode
- Separate build steps for client (Vite) and server (esbuild)

### Data Storage Solutions

**Current Implementation:**
- In-memory storage with pre-seeded room and hotel data
- TypeScript interfaces defining storage contract (`IStorage`)
- Sample data includes 30 rooms across 4 categories (deluxe, standard, suite, family)

**Database Schema (PostgreSQL-ready):**
- Drizzle ORM configuration with schema at `shared/schema.ts`
- Database URL configured via environment variable
- Migration system ready (`drizzle-kit push` for schema sync)
- Neon serverless PostgreSQL driver for connection pooling

**Data Models:**
- Room: id, name, category, description, price, images[], amenities[], maxGuests
- Availability: date, roomId, available (boolean)
- CategoryInfo: id, name, description, image, roomCount
- Enquiry: name, email, phone, checkIn, checkOut, guests, message (validated with Zod)

### External Dependencies

**Core UI Libraries:**
- shadcn/ui component collection (@radix-ui/* primitives)
- Tailwind CSS v4 with PostCSS and Autoprefixer
- class-variance-authority for component variant management
- clsx and tailwind-merge for conditional className utilities

**Data Fetching & Validation:**
- @tanstack/react-query for async state management
- Zod for schema validation and type inference
- drizzle-zod for database schema to Zod schema conversion
- react-hook-form with @hookform/resolvers for form handling

**Database & Backend:**
- @neondatabase/serverless for PostgreSQL connection
- drizzle-orm for type-safe SQL queries
- connect-pg-simple for PostgreSQL session storage (configured but not actively used)

**Utilities:**
- date-fns for date manipulation and formatting
- embla-carousel-react for image carousels
- cmdk for command palette UI (if needed)
- lucide-react for icon components

**Development Tools:**
- Vite plugins: @replit/vite-plugin-runtime-error-modal, cartographer, dev-banner
- tsx for TypeScript execution in development
- esbuild for server-side bundling in production

**Contact Integration:**
- Direct phone calling via `tel:` protocol
- WhatsApp messaging via `wa.me` URL scheme (no API key required)
- No third-party communication service dependencies

**Asset Management:**
- Static images stored in `attached_assets/generated_images/` directory
- Vite alias `@assets` for asset imports
- Image paths resolved at runtime through frontend routing