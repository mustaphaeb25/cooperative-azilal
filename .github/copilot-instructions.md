# AI Coding Agent Instructions for Cooperative Frontend

## Project Overview
A React + TypeScript e-commerce frontend (Cooperative) using Vite, Zustand, React Router, and Tailwind CSS. Multi-language support (EN, FR, AR) via i18next. Token-based auth with refresh token handling.

## Tech Stack & Setup
- **Build**: Vite (dev: `npm run dev`, build: `npm run build`, lint: `npm run lint`)
- **Language**: TypeScript 5.6 with strict mode, path aliases `@/*` → `./src/*`
- **Styling**: Tailwind CSS + PostCSS with custom color palette (primary orange/secondary gray)
- **State**: Zustand with persistence middleware for auth and cart
- **API**: Axios with interceptors for JWT auth and token refresh
- **Routing**: React Router 6 with private/public route guards
- **Forms**: React Hook Form + Zod validation
- **UI**: Custom component library in `src/components/ui/`

## Architecture Patterns

### 1. Authentication Flow
- **Store**: `src/store/authStore.ts` - Zustand with localStorage persistence
- **Service**: `src/services/auth.service.ts` - handles login/register/logout
- **Axios Setup**: `src/services/axios.ts` - auto-attaches Bearer token, handles 401 refresh
- **Routes**: `src/router/index.tsx` - `PrivateRoute` requires `isAuthenticated`, `PublicRoute` redirects if authenticated
- **Key Files**: See `STORAGE_KEYS` in `src/utils/constants.ts` for persistence keys
- **Pattern**: Store manages UI state; axios interceptors handle token lifecycle

### 2. State Management (Zustand)
- Stores in `src/store/`: `authStore.ts`, `cartStore.ts`, `uiStore.ts`
- All use `persist` middleware for localStorage
- Stores export single `use*Store` hook; components consume with destructuring
- Example: `const { user, isAuthenticated } = useAuthStore()`
- **Never** use multiple hooks in one component unless needed; prefer single store subscription

### 3. API Integration
- All services in `src/services/` follow the same pattern:
  - Export named object (e.g., `productsService`)
  - Methods return `ApiResponse<T>` or `ApiResponse<PaginatedResponse<T>>`
  - Use `api` instance from `axios.ts` for interceptor benefits
  - Params passed via `{ params }` in axios config
- **Type Safety**: All responses typed with `ApiResponse<T>` wrapper
- **Error Handling**: Let axios interceptors handle 401; services don't catch unless business logic requires

### 4. Component Structure
- **UI Components** (`src/components/ui/`): Presentational, no business logic
  - Props include Tailwind className + variant/size props
  - Use `cn()` utility from `src/utils/cn.ts` for class merging
  - Example: `Button` accepts `variant='primary'|'secondary'|'outline'|'ghost'|'danger'` + `size='sm'|'md'|'lg'`
- **Feature Components** (`src/components/features/`): Business logic, consume stores
  - Example: `ProductCard` uses `useRouter` and `onAddToCart` callback
- **Layout** (`src/components/layout/`): Page wrappers with nav/footer
- **Pattern**: Props over context; pass callbacks up, state down

### 5. Type Organization
- `src/types/`:
  - `api.types.ts` - ApiResponse, User, Role
  - `product.types.ts` - Product, Category, pagination
  - `cart.types.ts` - CartItem, cart-specific types
  - `order.types.ts` - Order, OrderStatus
  - `user.types.ts` - Profile, user-specific types
- **Import**: Use specific type files, not barrel imports

### 6. Internationalization (i18n)
- Setup in `src/i18n/index.ts` - initializes i18next with 3 languages
- Translation files in `src/i18n/{en,fr,ar}.json`
- **Usage**: `const { t } = useTranslation()` then `t('key.nested')`
- **Languages**: en (default), fr, ar (with Arabic font `Noto Sans Arabic` in Tailwind)

### 7. Styling Conventions
- **Tailwind First**: All styling via Tailwind + custom colors
- **Custom Palette**:
  - Primary: Orange gradient (50-900) - main actions/branding
  - Secondary: Gray gradient (50-900) - text/borders/backgrounds
- **Component Variants**: UI components use Tailwind class strings, not CSS modules
- **Responsive**: Mobile-first; use `md:`, `lg:` prefixes
- **CSS**: Only `src/index.css` + component-scoped styles; avoid global CSS

## File Location Patterns

| Purpose | Location | Pattern |
|---------|----------|---------|
| Pages | `src/pages/` | Export default React component; named files (e.g., `Shop.tsx`) |
| Hooks | `src/hooks/` | Export named hook (e.g., `useCart`) that wraps Zustand/API calls |
| Services | `src/services/` | Named exports (not default); e.g., `productsService.getProducts()` |
| Stores | `src/store/` | Export single hook per file; use Zustand create + persist |
| Types | `src/types/` | Modular by domain; prefer `export interface/type` |
| Components | `src/components/[ui\|features\|layout]/` | UI = reusable, Features = domain logic, Layout = page structure |
| Utils | `src/utils/` | Pure functions; `constants.ts`, `cn.ts`, `formatPrice.ts` |

## Common Workflows

### Adding a New Feature (e.g., Wishlist)
1. Define types in `src/types/wishlist.types.ts`
2. Create store in `src/store/wishlistStore.ts` (Zustand + persist)
3. Create service in `src/services/wishlist.service.ts` (API calls)
4. Create hook in `src/hooks/useWishlist.ts` (wrapper around store + service)
5. Create component in `src/components/features/WishlistItem.tsx` (consume hook)
6. Add route in `src/router/index.tsx`
7. Add i18n keys to `src/i18n/*.json`

### Creating a New Page
1. Create in `src/pages/NewPage.tsx`
2. Import and add to `src/router/index.tsx`
3. Add route constant to `src/utils/constants.ts` if needed
4. Use `useAuthStore()` for auth checks; wrap with `PrivateRoute` or `PublicRoute` in router
5. Import i18n: `const { t } = useTranslation()`

### Fixing a Bug in API Integration
1. Check axios interceptor logic in `src/services/axios.ts` first (token refresh)
2. Verify service method returns correct `ApiResponse<T>` in `src/services/*.ts`
3. Check component consumes hook correctly (destructuring, error handling)
4. Verify Zustand store mutation is correct (immutable updates)
5. Use React DevTools Profiler to check component rerenders

## Naming Conventions
- **Components**: PascalCase (e.g., `ProductCard.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `useCart.ts`)
- **Store hooks**: `use[Domain]Store` (e.g., `useAuthStore`)
- **Services**: [domain]`Service` (e.g., `productsService`)
- **Types**: PascalCase, suffix with domain or intent (e.g., `User`, `AuthResponse`)
- **Utils**: camelCase, descriptive (e.g., `formatPrice.ts`, `cn.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `STORAGE_KEYS`, `API_BASE_URL`)

## Key Environment Variables
- `VITE_API_URL`: Backend API base URL (defaults to `/api` if not set)
- Set in `.env` or `.env.local` for development

## Important Notes
- **Token Refresh**: Fully automated via axios interceptor; no manual handling needed
- **Cart Persistence**: `useCartStore` with localStorage; survives page reloads
- **Auth Persistence**: `useAuthStore` with localStorage; initializes with `isLoading: true` on app start
- **Untyped Files**: `useAuth.ts`, `useProducts.ts`, `App.tsx` are stubs; implement as needed
- **No Tests Yet**: No test files present; when adding tests, use Jest + React Testing Library
