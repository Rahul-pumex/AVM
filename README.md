# American Virtual Monitoring (AVM) Frontend

A professional CCTV monitoring and incident management system built with Next.js, Redux Toolkit, and Tailwind CSS.

## Features

- **User Authentication**: Secure login with role-based access control
- **Role-Based Dashboard**: Different interfaces for Admin, Supervisor, Staff, and User roles
- **Customer Management**: Add, edit, and manage customer organizations
- **Property Management**: Manage properties under customers
- **User Management**: Manage staff, supervisors, and user accounts
- **Incident Management**: Report and track incidents with photo attachments
- **Playback Requests**: User-submitted video review requests
- **Dropbox Integration**: Secure file storage and retrieval
- **Email Notifications**: Automated email workflows
- **Responsive Design**: Works on desktop and tablet devices

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form
- **Validation**: Yup

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── login/             # Login page
│   ├── dashboard/         # Dashboard page
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   ├── auth/             # Authentication components
│   ├── common/           # Common UI components
│   ├── layout/           # Layout components
│   └── providers/        # Context providers
├── store/                # Redux store
│   ├── slices/           # Redux slices
│   └── hooks.ts          # Redux hooks
├── services/             # API services
├── types/                # TypeScript types
├── utils/                # Utility functions
└── constants/            # Application constants
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd avm-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables:
```bash
cp .env.example .env.local
```

4. Update the environment variables:
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## User Roles

### Admin
- Full access to all features
- Customer onboarding
- Property management
- User assignment
- System oversight

### Supervisor
- View and manage incidents
- Assign staff to incidents
- Oversee mapped properties
- Generate reports

### Staff
- Create incidents
- Attach photos
- Generate incident reports
- Handle assigned properties

### User
- Limited to their properties
- Request video playbacks
- Raise incident tickets
- View personal incident history

## API Integration

The frontend integrates with a Java backend API. Make sure the backend is running on the configured port (default: 8080).

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Code Style

- Use TypeScript for all new code
- Follow ESLint configuration
- Use Prettier for code formatting
- Write meaningful component and function names

## Deployment

The application can be deployed to Vercel, Netlify, or any other Next.js-compatible hosting platform.

## Contributing

1. Create a feature branch
2. Make your changes
3. Add tests if applicable
4. Submit a pull request

## License

This project is proprietary software for American Virtual Monitoring.
