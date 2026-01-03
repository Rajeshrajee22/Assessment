# Study Abroad - Admin Dashboard

A modern, responsive admin dashboard built with Next.js, Material-UI (MUI), Zustand, and NextAuth for managing users and products.

## Features

- ✅ **Authentication**: Secure login using NextAuth with DummyJSON API
- ✅ **User Management**: Browse, search, and view detailed user information
- ✅ **Product Management**: Browse, search, filter by category, and view product details
- ✅ **State Management**: Zustand for efficient state management
- ✅ **Responsive Design**: Fully responsive UI using Material-UI
- ✅ **Performance Optimized**: React.memo, useCallback, and useMemo for optimal rendering
- ✅ **Client-Side Caching**: Intelligent caching to reduce API calls

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI Library**: Material-UI (MUI) v5
- **State Management**: Zustand
- **Authentication**: NextAuth.js
- **Language**: TypeScript
- **API**: DummyJSON (https://dummyjson.com/)

## Why Zustand?

Zustand was chosen for state management because:

1. **Simplicity**: Minimal boilerplate compared to Redux
2. **Small Footprint**: Lightweight library (~1KB gzipped)
3. **Built-in Async Actions**: No need for middleware like Redux Thunk
4. **Better for Small-Medium Apps**: Less overhead than Redux
5. **TypeScript Support**: Excellent type inference
6. **No Provider Needed**: Can be used outside React components

## Caching Strategy

The application implements client-side caching to improve performance:

- **Why Caching is Useful**: 
  - Reduces server load by minimizing API calls
  - Improves user experience with faster response times
  -  Reduces bandwidth usage

- **Implementation**:
  - Users and products data are cached in Zustand stores
  - Category list is cached separately to avoid repeated fetches
  - Cache persists during the session
  - Search and filter operations update the cache appropriately

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Assessment
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
NEXTAUTH_SECRET=your-secret-key-here-change-in-production
NEXTAUTH_URL=http://localhost:3000
```

**Note**: For production, use a strong, randomly generated secret. You can generate one using:
```bash
openssl rand -base64 32
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Login Credentials

Use the following test credentials from DummyJSON:

- **Username**: `kminchelle`
- **Password**: `0lelplR`

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes (NextAuth)
│   ├── dashboard/         # Dashboard page
│   ├── login/             # Login page
│   ├── users/             # Users list and detail pages
│   └── products/          # Products list and detail pages
├── components/            # Reusable React components
│   ├── Navbar.tsx
│   ├── ProtectedRoute.tsx
│   └── ThemeProvider.tsx
├── lib/                   # Utility functions
│   └── auth.ts           # NextAuth configuration
└── store/                 # Zustand stores
    ├── authStore.ts      # Authentication state
    ├── usersStore.ts     # Users data state
    └── productsStore.ts  # Products data state
```

## Performance Optimizations

The application includes several performance optimizations:

1. **React.memo**: Used for ProductCard, UserCard, UserRow, and ImageCarousel components to prevent unnecessary re-renders
2. **useCallback**: Used for event handlers (handleUserClick, handleProductClick, handleCategoryChange) to maintain referential equality
3. **useMemo**: Used for computed values (totalPages, discountPercentage) to avoid recalculation
4. **API-side Pagination**: Only loads the required number of items per page
5. **Debounced Search**: Search queries are debounced to reduce API calls

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## API Endpoints Used

### Authentication
- `POST https://dummyjson.com/auth/login` - User login

### Users
- `GET https://dummyjson.com/users?limit=10&skip=0` - List users with pagination
- `GET https://dummyjson.com/users/search?q=...` - Search users
- `GET https://dummyjson.com/users/{id}` - Get user details

### Products
- `GET https://dummyjson.com/products?limit=10&skip=0` - List products with pagination
- `GET https://dummyjson.com/products/search?q=...` - Search products
- `GET https://dummyjson.com/products/category/{category}` - Filter by category
- `GET https://dummyjson.com/products/{id}` - Get product details
- `GET https://dummyjson.com/products/categories` - Get all categories

## Features Implementation

### Authentication (1a)
- ✅ Admin login page using MUI
- ✅ DummyJSON login API integration
- ✅ NextAuth for authentication
- ✅ Token stored in Zustand and localStorage
- ✅ Redirect to dashboard after login
- ✅ Protected routes for unauthenticated users

### Users List + Single User View (1b)
- ✅ Responsive users list (table on desktop, cards on mobile)
- ✅ Pagination using limit and skip
- ✅ Search functionality
- ✅ Display: name, email, gender, phone, company
- ✅ Single user detail page with full information
- ✅ "Back to Users" link

### Products List + Single Product View (1c)
- ✅ Responsive products grid layout
- ✅ Pagination
- ✅ Search bar
- ✅ Category filter dropdown
- ✅ Display: image, title, price, category, rating
- ✅ Single product page with image carousel, description, specs
- ✅ "Back to Products" link

### State Management (Part 2)
- ✅ Zustand stores for auth, users, and products
- ✅ Async actions for API calls
- ✅ Comments explaining Zustand choice

### UI/UX & Optimization (Part 3)
- ✅ Entire UI using Material-UI
- ✅ Responsive layouts for all pages
- ✅ React.memo for component optimization
- ✅ useCallback and useMemo for performance
- ✅ API-side pagination
- ✅ Client-side caching with comments

## Deployment

1. Build the application:
```bash
npm run build
```

2. The application can be deployed to:
   - Vercel (recommended for Next.js)
   - Netlify
   - Any Node.js hosting service

3. Make sure to set the `NEXTAUTH_SECRET` and `NEXTAUTH_URL` environment variables in your hosting platform.

## License

This project is created for assessment purposes.

## Author

Created as part of the Study Abroad Frontend Technical Assessment.

