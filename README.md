# CIT NCC Portal

> **National Cadet Corps Unit at Chennai Institute of Technology** — Shaping disciplined, patriotic, and capable young leaders since 2001.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Folder Structure](#folder-structure)
- [Installation Guide](#installation-guide)
- [Requirements](#requirements)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [Component Documentation](#component-documentation)
- [Database Structure](#database-structure)
- [Authentication Flow](#authentication-flow)
- [Deployment Guide](#deployment-guide)
- [Security Considerations](#security-considerations)
- [Future Enhancements](#future-enhancements)
- [Troubleshooting Guide](#troubleshooting-guide)
- [Credits](#credits)
- [License](#license)

---

## Project Overview

### Purpose

The CIT NCC Portal is a comprehensive web application designed to manage and showcase the National Cadet Corps unit at Chennai Institute of Technology. It serves as the digital headquarters for cadet management, event coordination, achievement tracking, and public engagement.

### Objectives

| Objective | Description |
|-----------|-------------|
| **Digital Presence** | Establish a professional online presence for CIT NCC unit |
| **Cadet Management** | Streamline registration, tracking, and communication with cadets |
| **Event Coordination** | Manage camps, parades, training schedules, and outreach programs |
| **Achievement Tracking** | Document and showcase cadet and unit accomplishments |
| **Alumni Network** | Build and maintain a connected community of NCC alumni |
| **Administrative Efficiency** | Provide admin tools for managing registrations and approvals |

### Target Users

| User Role | Description |
|-----------|-------------|
| **Public Visitors** | Prospective cadets, parents, and general audience exploring NCC |
| **Cadets** | Enrolled NCC cadets managing their participation and records |
| **NCC Officers (ANO/PI)** | Administrative staff managing registrations and unit operations |
| **Admin** | Super administrators with full system access |
| **Alumni** | Former cadets connected through the alumni network |

---

## Features

### Public Website Features

- **Hero Section** — Dual-logo branding (CIT + NCC) with animated statistics counter
- **Announcements** — Scrolling marquee notice board for real-time updates
- **Quick Access Cards** — Dashboard-style navigation to key sections
- **About Section** — Mission, vision, quick facts, and core objectives
- **Activities Grid** — Showcase of training programs and community initiatives
- **Achievements Section** — Animated statistics with award badges
- **Events Timeline** — Chronological display of upcoming and recurring events
- **Camps Directory** — Detailed information about annual NCC camps
- **Photo Gallery** — Filterable tabbed gallery with lightbox viewer
- **Testimonials** — Voice cards from officers, cadets, and alumni
- **Alumni Directory** — Searchable and filterable alumni database
- **Contact Form** — Firebase-powered inquiry submission system
- **Footer** — Quick links, social media, and institutional contact info

### Cadet Features

- Registration form with validation (name, register number, department, year, etc.)
- Wing preference selection (Army Wing / No Preference)
- Real-time form validation with error feedback
- Toast notifications for submission status

### Admin Features

- **Dashboard** — Centralized admin panel with statistics overview
- **Tab Management** — Cadet registrations, contact messages, alumni registrations
- **Approval Workflow** — Approve or reject pending registrations
- **Delete Records** — Remove spam or outdated submissions
- **Role-Based Access** — Protected routes for admin, officer, and cadet roles

### Dashboard Features

- Statistics cards with live counts
- Data tables with status badges
- Loading states and empty state handling
- Responsive table layout with horizontal scroll

### Gallery Features

- Tab-based filtering by category
- Responsive masonry-style grid layout
- Lightbox modal with navigation (prev/next)
- Keyboard-accessible controls

### Events Features

- Timeline layout with color-coded categories
- Date badges and category tags
- Responsive card-based design

### Announcements Features

- Autoscrolling marquee display
- Color-coded type badges
- Date-stamped entries

### Recruitment Features

- Multi-step registration form
- Department and year selectors
- Gender and wing preference inputs
- Firebase Firestore integration for data persistence

---

## Technology Stack

### Core

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | ^19.0 | UI Component Library |
| **TypeScript** | ^5.7 | Type Safety & Developer Experience |
| **Vite** | ^8.0 | Build Tool & Development Server |
| **Tailwind CSS** | ^4.1 | Utility-First CSS Framework |

### UI & Components

| Library | Purpose |
|---------|---------|
| **Lucide React** | Icon system |
| **Radix UI** | Accessible headless UI primitives |
| **react-router-dom** | Client-side routing |
| **tailwindcss-animate** | Tailwind animation utilities |
| **class-variance-authority** | Component variant management |
| **clsx / tailwind-merge** | Class name utilities |

### Backend & Database

| Service | Purpose |
|---------|---------|
| **Firebase Auth** | Authentication (email/password & Google) |
| **Firebase Firestore** | NoSQL database for application data |
| **Firebase Storage** *(optional)* | Media and file storage |

### Other Dependencies

| Package | Purpose |
|---------|---------|
| `sonner` | Toast notifications |
| `@hookform/resolvers` | Form validation |
| `zod` | Schema validation |

---

## Folder Structure

```
cit-ncc-portal/
├── public/                       # Static assets served at root
│   ├── cit-logo.png              # Chennai Institute of Technology logo
│   ├── cit-logo.svg              # CIT logo (vector fallback)
│   ├── ncc-logo-.png             # National Cadet Corps logo
│   └── ncc-logo.svg              # NCC logo (vector fallback)
│
├── src/                          # Application entry point
│   └── main.tsx                  # React DOM render with providers
│
├── app/                          # Application layer
│   ├── app.tsx                   # Root component with routing & layout
│   ├── context/
│   │   └── AuthContext.tsx       # Firebase authentication context
│   ├── components/               # Reusable section components
│   │   ├── Navbar.tsx            # Navigation bar with scroll & mobile drawer
│   │   ├── HeroSection.tsx       # Homepage hero with logos & CTAs
│   │   ├── AnnouncementsSection.tsx  # Scrolling notice board
│   │   ├── QuickAccessCards.tsx  # Dashboard shortcut cards
│   │   ├── AboutSection.tsx      # Mission, vision, objectives
│   │   ├── ActivitiesSection.tsx # Training & activities grid
│   │   ├── AchievementsSection.tsx   # Stats counters & awards
│   │   ├── EventsSection.tsx     # Events timeline
│   │   ├── CampsSection.tsx      # Annual camps directory
│   │   ├── GallerySection.tsx    # Photo gallery with lightbox
│   │   ├── TestimonialsSection.tsx   # Alumni & cadet voices
│   │   ├── UnitsSection.tsx      # NCC unit/wing information
│   │   ├── AlumniSection.tsx     # Alumni directory search
│   │   ├── JoinSection.tsx       # Cadet registration form
│   │   ├── ContactSection.tsx    # Contact info & inquiry form
│   │   ├── FooterSection.tsx     # Site footer with links
│   │   └── ProtectedRoute.tsx    # Role-based route guard
│   │
│   └── pages/                    # Page-level components
│       ├── HomePage.tsx          # Landing page composition
│       ├── AboutNccPage.tsx      # History, values, about NCC
│       ├── ActivitiesPage.tsx    # Activities + camps
│       ├── AchievementsPage.tsx  # Awards, best cadets, results
│       ├── GalleryPage.tsx       # Full gallery view
│       ├── AlumniPage.tsx        # Alumni network & registration
│       ├── ContactPage.tsx       # Officers team & contact form
│       ├── LoginPage.tsx         # Authentication page
│       └── AdminDashboard.tsx    # Admin panel with data management
│
├── components/ui/                # Shadcn-style UI primitives
│   ├── badge.tsx
│   ├── button.tsx
│   ├── card.tsx
│   ├── dialog.tsx
│   ├── input.tsx
│   ├── label.tsx
│   ├── radio-group.tsx
│   ├── select.tsx
│   ├── sheet.tsx
│   ├── tabs.tsx
│   ├── textarea.tsx
│   ├── toast.tsx
│   └── toaster.tsx
│
├── hooks/                        # Custom React hooks
│   └── use-toast.ts              # Toast notification hook
│
├── lib/                          # Utilities & services
│   ├── firebase.ts               # Firebase initialization
│   ├── firestoreService.ts       # Firestore CRUD operations
│   └── utils.ts                  # Tailwind class merge utility
│
├── index.css                     # Global styles & CSS variables
├── index.html                    # HTML entry point
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── vite.config.ts                # Vite bundler configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies & scripts
├── .env                          # Environment variables
├── .gitignore                    # Git ignore rules
├── AGENTS.md                     # Agent configuration
├── image.png                     # Source CIT logo image
├── ncc-logo-.png                 # Source NCC logo image
└── README.md                     # Project documentation (this file)
```

### Key File Descriptions

| File | Purpose |
|------|---------|
| `src/main.tsx` | Application bootstrap with `StrictMode` and `AuthProvider` |
| `app/app.tsx` | Root component with `BrowserRouter`, `ScrollToTop`, and `Layout` |
| `app/context/AuthContext.tsx` | Firebase auth state management, exposes `useAuth()` hook |
| `lib/firebase.ts` | Firebase SDK initialization with config from env vars |
| `lib/firestoreService.ts` | Typed Firestore queries for cadets, contacts, and alumni |
| `index.css` | CSS variables, Tailwind directives, custom animations |
| `tailwind.config.js` | Custom color palette (ncc.navy, ncc.gold, ncc.red) and fonts |

---

## Installation Guide

### Prerequisites

Ensure the following are installed on your development machine:

- [Node.js](https://nodejs.org/) v18 or later
- [npm](https://www.npmjs.com/) v9 or later (or [bun](https://bun.sh/) v1.x)
- [Git](https://git-scm.com/) for version control

### Step-by-Step Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-org/cit-ncc-portal.git
cd cit-ncc-portal

# 2. Install dependencies
npm install
# or
bun install

# 3. Set up environment variables
cp .env.example .env
# Edit .env with your Firebase configuration values

# 4. Start the development server
npm run dev
# or
bun run dev

# 5. Open in browser
# Navigate to http://localhost:5173
```

---

## Requirements

### Software Requirements

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| **Node.js** | v18.0.0 | v22.x or later |
| **npm** | v9.0.0 | v10.x or later |
| **Operating System** | Windows 10 / macOS 12 / Ubuntu 20.04 | Windows 11 / macOS 14 / Ubuntu 24.04 |
| **Browser** | Chrome 90+, Firefox 90+, Edge 90+, Safari 15+ | Latest versions |

### Hardware Requirements

| Resource | Minimum | Recommended |
|----------|---------|-------------|
| **RAM** | 4 GB | 8 GB |
| **Storage** | 500 MB | 1 GB |
| **Processor** | Dual-core 2.0 GHz | Quad-core 2.5 GHz |

### Browser Support

| Browser | Supported Versions |
|---------|-------------------|
| Google Chrome | 2 latest major versions |
| Mozilla Firefox | 2 latest major versions |
| Microsoft Edge | 2 latest major versions |
| Apple Safari | 2 latest major versions |
| Samsung Internet | 2 latest major versions |

---

## Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_FIREBASE_API_KEY` | Firebase Web API Key | Yes |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain | Yes |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Project ID | Yes |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket | Yes |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase sender ID | Yes |
| `VITE_FIREBASE_APP_ID` | Firebase App ID | Yes |

> **Note:** All environment variables must be prefixed with `VITE_` to be exposed to the client-side Vite build.

---

## Running the Project

### Development Mode

```bash
npm run dev
```

Starts the Vite development server on `http://localhost:5173` with:
- Hot Module Replacement (HMR)
- TypeScript type checking
- Tailwind CSS JIT compilation
- Source maps for debugging

### Production Build

```bash
npm run build
```

Creates an optimized production build in the `dist/` directory:
- CSS minification and purging
- JavaScript bundling and minification
- Asset hashing for cache busting
- Tree shaking for unused code

### Preview Production Build

```bash
npm run preview
```

Serves the `dist/` directory locally to preview the production build.

---

## Component Documentation

### Layout Components

#### `Navbar`
- **File:** `app/components/Navbar.tsx`
- **Purpose:** Fixed top navigation with scroll-aware styling
- **Features:**
  - CIT and NCC dual logo display
  - Desktop horizontal nav links with active state indicator (gold underline)
  - Mobile responsive drawer (Sheet component)
  - Authentication-aware controls (Login/Logout/Dashboard)
  - "Join NCC" call-to-action button
  - Auto-scroll to top on navigation

#### `FooterSection`
- **File:** `app/components/FooterSection.tsx`
- **Purpose:** Site-wide footer with branding and navigation
- **Sections:** Brand column, Quick Links, Social Media, Contact Information

### Section Components

#### `HeroSection`
- **File:** `app/components/HeroSection.tsx`
- **Purpose:** Landing page hero with dual logos and main CTA
- **Features:** Animated fade-in effects, gold divider, statistics row, primary/secondary buttons

#### `AnnouncementsSection`
- **File:** `app/components/AnnouncementsSection.tsx`
- **Purpose:** Scrolling marquee for time-sensitive notices
- **Features:** Color-coded type badges, date stamps, infinite scroll animation

#### `QuickAccessCards`
- **File:** `app/components/QuickAccessCards.tsx`
- **Purpose:** Dashboard-style shortcut navigation cards
- **Features:** Hover animations, Lucide icons, descriptive text

#### `AboutSection`
- **File:** `app/components/AboutSection.tsx`
- **Purpose:** Unit mission, vision, quick facts, and objectives
- **Features:** Card layouts with gold and navy accents, numbered objectives

#### `ActivitiesSection`
- **File:** `app/components/ActivitiesSection.tsx`
- **Purpose:** Grid of training and community activities
- **Features:** Navy icon containers, hover scale effects, descriptive text

#### `AchievementsSection`
- **File:** `app/components/AchievementsSection.tsx`
- **Purpose:** Animated statistics counters and award badges
- **Features:** Intersection Observer-based counter animation, navy top border on stat cards, tag-style awards

#### `EventsSection`
- **File:** `app/components/EventsSection.tsx`
- **Purpose:** Chronological events timeline
- **Features:** Color-coded timeline dots, category badges, card-based event entries

#### `CampsSection`
- **File:** `app/components/CampsSection.tsx`
- **Purpose:** NCC camp directory with eligibility and duration
- **Features:** Color-coded headers, two-column metadata layout

#### `GallerySection`
- **File:** `app/components/GallerySection.tsx`
- **Purpose:** Photo gallery with filtering and lightbox
- **Features:** Tab-based category filter, masonry grid, modal lightbox with navigation

#### `TestimonialsSection`
- **File:** `app/components/TestimonialsSection.tsx`
- **Purpose:** Quote cards from officers, cadets, and alumni
- **Features:** Star ratings, italic quotes, avatar initials

#### `UnitsSection`
- **File:** `app/components/UnitsSection.tsx`
- **Purpose:** NCC unit/wing information
- **Features:** Intersection Observer animations, navy header, metadata card

#### `AlumniSection`
- **File:** `app/components/AlumniSection.tsx`
- **Purpose:** Searchable alumni directory
- **Features:** Search input, department/batch filters, profile cards

#### `JoinSection`
- **File:** `app/components/JoinSection.tsx`
- **Purpose:** Cadet registration form
- **Features:** Multi-field form with validation, gender radio group, wing select, loading state, success confirmation

#### `ContactSection`
- **File:** `app/components/ContactSection.tsx`
- **Purpose:** Contact information and inquiry form
- **Features:** Info cards with icons, embedded map link, form with Firebase submission

### Page Components

#### `HomePage`
- Composes HeroSection, AnnouncementsSection, QuickAccessCards

#### `AboutNccPage`
- History timeline, AboutSection (reused), Core Values cards

#### `ActivitiesPage`
- ActivitiesSection, CampsSection

#### `AchievementsPage`
- AchievementsSection, Awards grid, Best Cadets, Competition Results

#### `GalleryPage`
- GallerySection (full view)

#### `AlumniPage`
- Alumni hero cards, Alumni directory, Testimonials, Events, Registration form, JoinSection

#### `ContactPage`
- NCC Officers team cards, ContactSection

#### `LoginPage`
- Dual logo branding, email/password login, Google sign-in, error handling

#### `AdminDashboard`
- Statistics overview, tabbed data tables, approve/reject/delete actions

### Utility Components

#### `ProtectedRoute`
- **File:** `app/components/ProtectedRoute.tsx`
- **Purpose:** Route guard for role-based access control
- **Features:** Loading spinner, unauthorized screen with navigation, role verification

---

## Database Structure

### Firebase Firestore Collections

#### `cadets` Collection

Stores cadet registration submissions.

```typescript
interface CadetRegistration {
  id?: string;
  name: string;
  regno: string;
  dept: string;
  year: string;
  email: string;
  mobile: string;
  gender: string;
  wing: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Timestamp;
}
```

| Field | Type | Description |
|-------|------|-------------|
| `name` | `string` | Full name of the cadet |
| `regno` | `string` | University register number |
| `dept` | `string` | Department name |
| `year` | `string` | Academic year |
| `email` | `string` | Email address |
| `mobile` | `string` | 10-digit mobile number |
| `gender` | `string` | Male / Female / Other |
| `wing` | `string` | NCC wing preference |
| `status` | `string` | `pending` \| `approved` \| `rejected` |
| `createdAt` | `Timestamp` | Auto-generated submission timestamp |

#### `contacts` Collection

Stores contact form submissions.

```typescript
interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  message: string;
  createdAt: Timestamp;
}
```

#### `alumni_registrations` Collection

Stores alumni network registration requests.

```typescript
interface AlumniRegistration {
  id?: string;
  name: string;
  batch: string;
  dept: string;
  email: string;
  phone: string;
  linkedin?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Timestamp;
}
```

#### `users` Collection

Stores application user profiles and roles.

```typescript
interface UserData {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'officer' | 'cadet' | 'alumni';
  createdAt: Timestamp;
}
```

### Data Flow

```
User (Browser)
  │
  ├── Public Routes ──────► No Auth Required
  │                              │
  │                              ▼
  │                        Firebase Firestore
  │                        (read-only public data)
  │
  └── Admin Routes ───────► Auth Required
                               │
                               ▼
                         Firebase Auth
                         (email/password or Google)
                               │
                               ▼
                         Role Verification
                         (Firestore `users` collection)
                               │
                               ▼
                         CRUD Operations
                         (Firestore via `firestoreService.ts`)
```

---

## Authentication Flow

### Authentication Providers

| Provider | Method | Use Case |
|----------|--------|----------|
| **Email/Password** | `signInWithEmailAndPassword` | Admin & officer login |
| **Google** | `signInWithPopup` | Alumni & general user login |

### Authentication Architecture

```
App Component
  └── AuthProvider (context)
        └── onAuthStateChanged listener
              ├── User authenticated → fetch UserData from Firestore
              └── User not authenticated → null state
```

### Role-Based Access Control

| Role | Access Level |
|------|-------------|
| `admin` | Full dashboard access (`/admin`, `/admin/dashboard`) |
| `officer` | Dashboard access (`/officer`) |
| `cadet` | Basic dashboard (`/dashboard`) |
| `alumni` | Public alumni features only |

### Route Protection

The `ProtectedRoute` component wraps admin pages and:
1. Shows loading spinner while auth state resolves
2. Redirects to `/login` if unauthenticated
3. Validates user role against required roles
4. Shows unauthorized screen with navigation option if role insufficient

### Login Flow

```
User visits /login
  ├── Enters email & password
  │     └── Firebase Auth validates credentials
  │           ├── Success → Redirect to /admin
  │           └── Error → Display error message
  │
  └── Clicks Google Sign-In
        └── Google OAuth popup
              ├── Success → Create user in Firestore → Redirect to /alumni
              └── Error → Display error message
```

---

## Deployment Guide

### Firebase Hosting

```bash
# 1. Install Firebase CLI
npm install -g firebase-tools

# 2. Login to Firebase
firebase login

# 3. Initialize Firebase Hosting
firebase init hosting
# Select your Firebase project
# Set public directory to 'dist'
# Configure as single-page app: Yes

# 4. Build the project
npm run build

# 5. Deploy to Firebase
firebase deploy --only hosting
```

### Vercel

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# Or connect your Git repository to Vercel for automatic deployment:
# 1. Push code to GitHub/GitLab
# 2. Import project in Vercel dashboard
# 3. Set build command: npm run build
# 4. Set output directory: dist
# 5. Add environment variables in Vercel dashboard
```

### Netlify

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Build and deploy
npm run build
netlify deploy --prod --dir=dist

# Or connect via Git:
# 1. Push code to GitHub/GitLab
# 2. Import project in Netlify dashboard
# 3. Set build command: npm run build
# 4. Set publish directory: dist
# 5. Add environment variables in Netlify dashboard
# 6. Add _redirects file for SPA routing:
#    /*    /index.html   200
```

---

## Security Considerations

### Best Practices

| Area | Recommendation |
|------|----------------|
| **Environment Variables** | Never commit `.env` files to version control. Use `.env.example` as a template. |
| **Firebase Security Rules** | Implement Firestore security rules to restrict access based on authentication and data validation. |
| **Authentication** | Enable only necessary authentication providers. Use strong password policies. |
| **Data Validation** | Always validate data server-side (Firestore security rules) in addition to client-side validation. |
| **XSS Protection** | React's JSX automatically escapes output. Avoid `dangerouslySetInnerHTML`. |
| **CSRF Protection** | Firebase Auth tokens are short-lived and automatically refreshed. |
| **HTTPS** | Ensure all communications use HTTPS in production. |
| **Dependency Scanning** | Regularly run `npm audit` to check for vulnerable dependencies. |

### Recommended Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public read access for cadets, contacts, alumni_registrations
    match /{collection}/{document} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null 
        && exists(/databases/$(database)/documents/users/$(request.auth.uid))
        && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // Protected users collection
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

## Future Enhancements

| Feature | Priority | Description |
|---------|----------|-------------|
| **Cadet Dashboard** | High | Personalized dashboard for enrolled cadets with schedule, attendance, and progress tracking |
| **Attendance System** | High | Digital attendance marking for drill sessions and camps |
| **Certificate Generation** | Medium | Auto-generate participation and achievement certificates |
| **Notification System** | Medium | Email/SMS notifications for events, deadlines, and approvals |
| **Photo Upload** | Medium | Allow admins to upload actual photos to the gallery |
| **Event Registration** | Medium | Online registration for camps and events |
| **Messaging System** | Low | In-app messaging between officers and cadets |
| **Analytics Dashboard** | Low | Visual analytics for cadet enrollment, demographics, and trends |
| **Mobile App** | Low | React Native or PWA for mobile access |
| **Integration with ERP** | Low | Sync cadet data with college academic system |

---

## Troubleshooting Guide

### Common Issues

#### Build Fails with Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm cache clean --force
npm install
```

#### Firebase Initialization Error

- Verify all environment variables are set in `.env`
- Ensure Firebase project is created and Authentication is enabled
- Check Firestore database is created (not in disabled state)

#### Login Not Working

- Ensure Firebase Authentication is enabled in Firebase Console
- Verify email/password provider is enabled
- Check that the user exists in Firebase Authentication

#### TypeScript Errors

```bash
# Run type check
npx tsc --noEmit

# Clear TypeScript cache
rm -rf node_modules/.cache
```

#### Port Already in Use

```bash
# Kill process on port 5173 (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Or use a different port
npx vite --port 3000
```

### Getting Help

- Check the Firebase Console for error logs
- Review browser console for client-side errors
- Ensure all dependencies are up to date: `npm outdated`

---

## Credits

### Chennai Institute of Technology

**Chennai Institute of Technology** (CIT), established in 2001, is a premier engineering institution located in Kundrathur, Chennai, Tamil Nadu. The CIT NCC Unit has been shaping disciplined, patriotic, and capable young leaders since the institute's founding.

### NCC Unit Details

| Detail | Information |
|--------|-------------|
| **Unit** | 1 TN BN NCC |
| **Wing** | Army Wing |
| **Directorate** | Tamil Nadu & Puducherry |
| **Established** | 2001 |
| **Cadets Trained** | 500+ |
| **RDC Cadets** | 20+ |
| **National Awards** | 15+ |

### Team

- **Lt. Ramesh Kumar** — Associate NCC Officer (ANO)
- **Sub. Suresh Kumar** — Permanent Instructor (PI)
- **Clerk R. Rajesh** — Administrative Staff

---

## License

Copyright © 2025 Chennai Institute of Technology. All rights reserved.

This project is developed for the official use of the CIT NCC Unit. Unauthorized copying, modification, distribution, or use of this software without prior written permission from Chennai Institute of Technology is strictly prohibited.

---

*Built with ❤️ for the NCC Cadets of Chennai Institute of Technology.*
