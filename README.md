# OLAM Clinics - Frontend

Modern medical clinic website built with React 19 + TypeScript + Tailwind CSS v4, integrated with NestJS backend API.

For production deployment on a VPS with a PSCloud-managed domain, see [deploy/README.md](deploy/README.md).

## Features

✅ **9 Homepage Sections**: Hero, Diagnostics, Services Mosaic, Specialist Finder, Doctors, Reviews, Articles, Branches+FAQ, Footer  
✅ **5 Pages**: Homepage, About, Doctors (list + detail), Services (list + detail), Contacts  
✅ **Backend Integration**: Fetches doctors, services, FAQs from NestJS API  
✅ **Bilingual**: Russian/Uzbek UI and editable content in both languages  
✅ **Loading States**: Spinners, error messages, empty states  
✅ **Detail Pages**: Full doctor profiles, service specifications  

## Tech Stack

- **React 19.2.8** + **TypeScript 6.0.2** + **Vite 8.3.0**
- **Tailwind CSS 4.3.3** with Vite plugin
- **React Router DOM 7.18.3**
- **TanStack Query 5.x** for server state
- **Axios** for API calls
- **Context API** for language state

## Architecture

### Frontend Structure
```
src/
├── api/              # API client + endpoint functions
│   ├── client.ts     # Axios instance with response unwrapper
│   ├── doctors.ts    # fetchDoctors(), fetchDoctor(slug)
│   ├── services.ts   # fetchServices(), fetchService(slug)
│   ├── faqs.ts       # fetchFaqs(context)
│   └── specialties.ts
├── components/       # React components
│   ├── LoadingSpinner.tsx
│   ├── ErrorMessage.tsx
│   ├── doctors-section.tsx
│   ├── services-mosaic.tsx
│   └── ...
├── context/          # LanguageContext (ru/uz)
├── data/             # Hardcoded data (reviews, articles, locations)
├── lib/              # queryClient.ts (TanStack Query config)
├── pages/            # Route pages
│   ├── home/
│   ├── doctors/      # List + detail
│   ├── service/      # List + detail
│   ├── about/
│   └── contacts/
├── types/            # TypeScript types
│   ├── index.ts      # Frontend types
│   └── api.ts        # Backend API types
└── utils/
    └── adapters.ts   # Backend → Frontend type adapters
```

### Backend Integration

**API Base URL**: `http://localhost:3000/api`

**Endpoints Used**:
- `GET /doctors` - List doctors (filters: specialty, search)
- `GET /doctors/:slug` - Doctor detail
- `GET /services` - List services (filters: category, audience)
- `GET /services/:slug` - Service detail
- `GET /faqs?context=home` - FAQs filtered by context
- `GET /specialties` - Specialties list

**Response Format**: All endpoints wrap data in:
```json
{
  "success": true,
  "data": [...],
  "message": "optional"
}
```

**Adapter Layer**: Backend entities use single-language fields (`name`, `question`). Adapters in `src/utils/adapters.ts` map to bilingual frontend types (`nameRu/nameUz`). Uzbek currently mirrors Russian (TODO: add translations).

## Setup

### Prerequisites
- Node.js 18+
- Backend running on `http://localhost:3000`
- PostgreSQL database (for backend)

### Installation

```bash
# Install dependencies
npm install

# Create .env.local
echo "VITE_API_BASE_URL=http://localhost:3000/api" > .env.local
```

### Development

```bash
# Start dev server (port 5173 or 5174)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Backend Setup (Required)

```bash
# In ../Olam Klinika directory
npm install
npm run start:dev  # Port 3000

# Ensure PostgreSQL running
# DB: hospital on localhost:5432
# User: postgres / Pass: 1111
```

## Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | HomePage | 9 sections with live data |
| `/about` | AboutPage | Static about page |
| `/doctors` | DoctorsPage | Doctor list (backend) |
| `/doctors/:slug` | DoctorDetailPage | Full profile |
| `/services` | ServicePage | Service list (backend) |
| `/services/:slug` | ServiceDetailPage | Full specs |
| `/contacts` | ContactsPage | Static contacts |

## Data Sources

### From Backend API
- ✅ Doctors (profiles, education, symptoms, schedules)
- ✅ Services (descriptions, pricing, process steps)
- ✅ FAQs (context-filtered by page)
- ✅ Specialties (categories)

### Hardcoded (Static)
- Reviews/testimonials (`src/data/reviews.ts`)
- Blog articles (`src/data/articles.ts`)
- Branch locations (`src/data/locations.ts`)
- Symptoms (`src/data/symptoms.ts`)
- Navigation items (`src/data/navigation.ts`)

## Language Support

**UI**: Fully bilingual Russian/Uzbek via `useLanguage()` hook  
**Content**: Single-language from backend (Russian)  
**Toggle**: Flag button in header switches UI language  

## Design System

**Colors**:
- Primary: `#2858ff`
- Accent: `#ff3347`
- Blue 800: `#1739b8`
- BG Page: `#f8fafd`
- Border: `#d5dde8`

**Typography**: Google Sans  
- H1: 64px/700
- H2: 44px/700
- Body: 16px/400

**Spacing**: 96px horizontal padding (`px-24`)

## Error Handling

- **Loading**: `<LoadingSpinner />` with blue spinner
- **Error**: `<ErrorMessage />` with retry button
- **Empty**: Custom messages per component
- **404**: Gray placeholders for missing images

## Build

```bash
npm run build
```

Output: `dist/` directory  
Bundle: ~436KB JS + 23KB CSS (gzipped: 136KB + 5KB)  
Modules: 175

## Performance

- **TanStack Query**: 5min stale time, 10min cache
- **Code Splitting**: Route-based
- **Image Strategy**: Gray placeholders (bg-gray-300), no heavy images

## Browser Support

Modern browsers with ES2020 support:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Admin Panel

Separate admin panel exists at `../olam-clinics-admin-panel` (React + MUI + Zustand) for managing backend content. Uses same API with JWT authentication.

## License

Proprietary - OLAM Clinics
