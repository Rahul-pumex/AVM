# AVM Frontend Project Structure

## Overview
This document outlines the complete folder structure and organization for the American Virtual Monitoring (AVM) frontend application.

## Root Structure
```
avm-frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/            # Reusable React components
│   ├── store/                # Redux store and slices
│   ├── services/             # API services and external integrations
│   ├── types/                # TypeScript type definitions
│   ├── utils/                # Utility functions and helpers
│   ├── constants/            # Application constants
│   └── hooks/                # Custom React hooks
├── public/                   # Static assets
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── README.md                # Project documentation
```

## Detailed Structure

### `/src/app/` - Next.js App Router
```
app/
├── layout.tsx               # Root layout with Redux Provider
├── page.tsx                # Home page (redirects to login)
├── login/
│   └── page.tsx            # Login page
├── dashboard/
│   └── page.tsx            # Dashboard page
├── customers/
│   ├── page.tsx            # Customer list
│   ├── [id]/
│   │   └── page.tsx        # Customer details
│   └── new/
│       └── page.tsx        # New customer form
├── properties/
│   ├── page.tsx            # Property list
│   ├── [id]/
│   │   └── page.tsx        # Property details
│   └── new/
│       └── page.tsx        # New property form
├── users/
│   ├── page.tsx            # User list
│   ├── [id]/
│   │   └── page.tsx        # User details
│   └── new/
│       └── page.tsx        # New user form
├── incidents/
│   ├── page.tsx            # Incident list
│   ├── [id]/
│   │   └── page.tsx        # Incident details
│   └── new/
│       └── page.tsx        # New incident form
├── playbacks/
│   ├── page.tsx            # Playback list
│   ├── [id]/
│   │   └── page.tsx        # Playback details
│   └── new/
│       └── page.tsx        # New playback form
├── reports/
│   ├── page.tsx            # Report list
│   └── [id]/
│       └── page.tsx        # Report details
├── settings/
│   ├── page.tsx            # Settings page
│   └── profile/
│       └── page.tsx        # Profile settings
└── notifications/
    └── page.tsx            # Notifications page
```

### `/src/components/` - React Components
```
components/
├── auth/                   # Authentication components
│   ├── LoginForm.tsx      # Login form component
│   └── SurveillanceGrid.tsx # Surveillance grid for login page
├── common/                # Common UI components
│   ├── Button.tsx         # Reusable button component
│   ├── Input.tsx         # Reusable input component
│   ├── Modal.tsx         # Modal dialog component
│   ├── Table.tsx         # Data table component
│   ├── Pagination.tsx    # Pagination component
│   ├── Loading.tsx       # Loading spinner component
│   └── Alert.tsx         # Alert/notification component
├── layout/               # Layout components
│   ├── Header.tsx        # Application header
│   ├── Sidebar.tsx       # Navigation sidebar
│   ├── Footer.tsx        # Application footer
│   └── Navigation.tsx   # Navigation menu
├── dashboard/           # Dashboard-specific components
│   ├── DashboardStats.tsx    # Dashboard statistics
│   ├── RecentIncidents.tsx   # Recent incidents widget
│   ├── RecentPlaybacks.tsx   # Recent playbacks widget
│   └── ActivityFeed.tsx      # Activity feed widget
├── customers/          # Customer management components
│   ├── CustomerList.tsx      # Customer list component
│   ├── CustomerForm.tsx      # Customer form component
│   └── CustomerDetails.tsx   # Customer details component
├── properties/         # Property management components
│   ├── PropertyList.tsx      # Property list component
│   ├── PropertyForm.tsx      # Property form component
│   └── PropertyDetails.tsx   # Property details component
├── users/             # User management components
│   ├── UserList.tsx         # User list component
│   ├── UserForm.tsx         # User form component
│   └── UserDetails.tsx      # User details component
├── incidents/         # Incident management components
│   ├── IncidentList.tsx      # Incident list component
│   ├── IncidentForm.tsx      # Incident form component
│   ├── IncidentDetails.tsx  # Incident details component
│   └── IncidentFilters.tsx  # Incident filters component
├── playbacks/        # Playback management components
│   ├── PlaybackList.tsx      # Playback list component
│   ├── PlaybackForm.tsx      # Playback form component
│   ├── PlaybackDetails.tsx   # Playback details component
│   └── PlaybackFilters.tsx   # Playback filters component
├── reports/          # Report components
│   ├── ReportGenerator.tsx   # Report generator component
│   ├── ReportViewer.tsx      # Report viewer component
│   └── ReportFilters.tsx     # Report filters component
├── notifications/    # Notification components
│   ├── NotificationList.tsx  # Notification list component
│   └── NotificationItem.tsx  # Notification item component
├── settings/        # Settings components
│   ├── ProfileSettings.tsx   # Profile settings component
│   └── SystemSettings.tsx    # System settings component
└── providers/      # Context providers
    └── Providers.tsx         # Redux provider wrapper
```

### `/src/store/` - Redux Store
```
store/
├── index.ts                 # Store configuration
├── hooks.ts                 # Redux hooks
└── slices/                  # Redux slices
    ├── authSlice.ts         # Authentication state
    ├── customerSlice.ts     # Customer state
    ├── propertySlice.ts     # Property state
    ├── userSlice.ts         # User state
    ├── incidentSlice.ts     # Incident state
    └── playbackSlice.ts     # Playback state
```

### `/src/services/` - API Services
```
services/
├── api.ts                   # Axios configuration
├── authService.ts           # Authentication API calls
├── customerService.ts       # Customer API calls
├── propertyService.ts       # Property API calls
├── userService.ts          # User API calls
├── incidentService.ts       # Incident API calls
├── playbackService.ts       # Playback API calls
├── reportService.ts         # Report API calls
├── notificationService.ts    # Notification API calls
├── dropboxService.ts        # Dropbox integration
└── emailService.ts          # Email service integration
```

### `/src/types/` - TypeScript Types
```
types/
└── index.ts                 # Common type definitions
```

### `/src/utils/` - Utility Functions
```
utils/
└── index.ts                 # Utility functions
```

### `/src/constants/` - Application Constants
```
constants/
└── index.ts                 # Application constants
```

### `/src/hooks/` - Custom React Hooks
```
hooks/
├── auth/                   # Authentication hooks
│   ├── useAuth.ts          # Authentication hook
│   └── usePermissions.ts   # Permission checking hook
├── data/                   # Data fetching hooks
│   ├── useCustomers.ts     # Customer data hook
│   ├── useProperties.ts    # Property data hook
│   ├── useUsers.ts         # User data hook
│   ├── useIncidents.ts     # Incident data hook
│   └── usePlaybacks.ts     # Playback data hook
├── ui/                     # UI interaction hooks
│   ├── useModal.ts         # Modal state hook
│   ├── useNotification.ts  # Notification hook
│   └── useForm.ts          # Form handling hook
└── utils/                  # Utility hooks
    ├── useLocalStorage.ts  # Local storage hook
    ├── useDebounce.ts      # Debounce hook
    └── useInterval.ts      # Interval hook
```

## Key Features Implemented

### ✅ Completed
- Next.js 14 project setup with TypeScript
- Redux Toolkit store configuration
- Authentication slice and state management
- Login page with surveillance grid
- Basic routing structure
- API service layer setup
- Utility functions and constants
- Project documentation

### 🚧 In Progress
- Component structure setup
- Service layer implementation
- Type definitions

### 📋 Planned
- Dashboard components
- CRUD operations for all entities
- Role-based access control
- Dropbox integration
- Email notifications
- Advanced filtering and search
- Report generation
- Real-time notifications

## Development Guidelines

1. **Component Structure**: Use functional components with TypeScript
2. **State Management**: Use Redux Toolkit for global state
3. **Styling**: Use Tailwind CSS for consistent styling
4. **API Calls**: Use Axios with interceptors for authentication
5. **Type Safety**: Define proper TypeScript interfaces
6. **Error Handling**: Implement proper error boundaries and handling
7. **Performance**: Use React.memo and useMemo where appropriate
8. **Accessibility**: Follow WCAG guidelines for accessibility

## Next Steps

1. Install dependencies: `npm install`
2. Set up environment variables
3. Start development server: `npm run dev`
4. Begin implementing dashboard components
5. Add remaining CRUD operations
6. Implement role-based routing
7. Add Dropbox integration
8. Set up email notifications
