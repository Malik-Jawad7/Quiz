// // Data/categories/nextJs.js
// export const nextJs = [
//   {
//     id: 1,
//     question: "You're building a large e-commerce site with 10,000+ product pages. Products update every 5 minutes. You need optimal SEO with fresh data. Which data fetching strategy provides the best balance of performance and freshness?",
//     options: [
//       "getStaticProps with revalidate: 300 + fallback: true",
//       "getServerSideProps with caching headers",
//       "Incremental Static Regeneration with on-demand revalidation",
//       "Client-side fetching with SWR and stale-while-revalidate"
//     ],
//     correctAnswer: 2,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "On-demand revalidation allows immediate updates when products change while maintaining static generation benefits for SEO and performance."
//   },
//   {
//     id: 2,
//     question: "Your application needs real-time notifications across multiple tabs. You're using Next.js 14 App Router. What's the most efficient way to sync state between tabs without excessive re-renders?",
//     options: [
//       "Broadcast Channel API with React Context",
//       "Service Worker with postMessage",
//       "LocalStorage events with useSyncExternalStore",
//       "WebSocket with shared Worker"
//     ],
//     correctAnswer: 2,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "useSyncExternalStore + localStorage events provide efficient cross-tab synchronization without constant polling or WebSocket overhead."
//   },
//   {
//     id: 3,
//     question: "You need to implement A/B testing for a pricing page. The test should work without JavaScript for SSR and persist across page reloads. What's the optimal approach in Next.js?",
//     options: [
//       "Middleware with cookie-based variant assignment",
//       "Edge Config with feature flags",
//       "Dynamic route segments with rewrites",
//       "API route with redirect based on user ID"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Middleware runs before rendering, assigns variants via cookies, works without JS, and provides persistence across sessions."
//   },
//   {
//     id: 4,
//     question: "You're building a dashboard with 50+ charts that fetch from different APIs. The page takes 8 seconds to load on slow connections. How do you optimize without compromising data freshness?",
//     options: [
//       "React Suspense with streaming SSR and loading states",
//       "getServerSideProps with Promise.all and caching",
//       "Client-side fetching with skeleton loaders",
//       "Static generation with background revalidation"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Streaming SSR sends HTML chunks as they're ready, showing loading states immediately while data fetches in parallel."
//   },
//   {
//     id: 5,
//     question: "Your application has role-based access control (Admin, User, Guest). You need to protect routes at build time, runtime, and middleware level. What's the most secure architecture?",
//     options: [
//       "Middleware + Server Components + Database checks",
//       "JWT tokens with getServerSideProps validation",
//       "NextAuth.js with middleware and role checks",
//       "Custom auth service with edge middleware"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Multi-layer protection: middleware blocks early, server components verify in component tree, database ensures source of truth."
//   },
//   {
//     id: 6,
//     question: "You're implementing a search with real-time suggestions. It must be debounced, cancel previous requests, and handle rapid typing. What's the most performant implementation?",
//     options: [
//       "useDebounce with AbortController in useEffect",
//       "React Query useQuery with debounced key",
//       "SWR with fetcher and dedupingInterval",
//       "Custom hook with request caching and cleanup"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "AbortController cancels in-flight requests, useEffect cleanup prevents memory leaks, debounce reduces API calls."
//   },
//   {
//     id: 7,
//     question: "You need to upload 1GB videos with progress tracking and resumable uploads. The server has 512MB memory limit. What's the optimal Next.js API route implementation?",
//     options: [
//       "Multipart upload to S3 with presigned URLs",
//       "FormData parsing with busboy and chunking",
//       "Direct file stream to cloud storage",
//       "WebSocket with binary data streaming"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "S3 multipart handles large files, presigned URLs bypass server memory, client-side SDK provides progress and resume."
//   },
//   {
//     id: 8,
//     question: "Your app needs to support 50 languages with RTL support. Content updates daily. You need optimal performance with minimal bundle size. What's the best i18n strategy?",
//     options: [
//       "next-intl with dynamic imports and middleware",
//       "next-i18next with getStaticProps and namespaces",
//       "Custom JSON loader with React Context",
//       "CMS integration with locale-based routing"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "next-intl supports App Router, dynamic imports reduce bundle, middleware handles locale detection, RTL built-in."
//   },
//   {
//     id: 9,
//     question: "You're building a collaborative editor like Google Docs. Multiple users can edit simultaneously. What's the best real-time sync strategy with conflict resolution?",
//     options: [
//       "Operational Transformation with WebSockets",
//       "Conflict-free Replicated Data Types (CRDTs)",
//       "Polling with optimistic UI and versioning",
//       "Server-Sent Events with differential updates"
//     ],
//     correctAnswer: 1,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "CRDTs provide automatic conflict resolution without central coordination, perfect for collaborative editing."
//   },
//   {
//     id: 10,
//     question: "Your dashboard shows live metrics that update every second. It must work for 10,000+ concurrent users. How do you prevent server overload while maintaining real-time updates?",
//     options: [
//       "Server-Sent Events with edge caching",
//       "WebSocket with connection pooling",
//       "Polling with exponential backoff",
//       "GraphQL subscriptions with persisted queries"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "SSE is HTTP-based (no handshake), works with edge caching, efficient for one-way real-time data from server."
//   },
//   {
//     id: 11,
//     question: "You need to implement a shopping cart that persists across devices. User might switch between mobile and desktop. What's the best sync strategy?",
//     options: [
//       "IndexedDB with background sync + server API",
//       "LocalStorage with WebSocket synchronization",
//       "Cookies with middleware cart hydration",
//       "Redux Persist with cross-tab sync"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "IndexedDB handles large cart data, background sync works offline, server API ensures cross-device consistency."
//   },
//   {
//     id: 12,
//     question: "Your app has a complex form with 100+ fields, conditional logic, and file uploads. It must survive page refreshes. What's the most robust implementation?",
//     options: [
//       "React Hook Form with localStorage persistence",
//       "Formik with auto-save to IndexedDB",
//       "Redux Form with saga middleware",
//       "Custom form state with context and serialization"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "React Hook Form has minimal re-renders, localStorage provides persistence, Zod integration for validation."
//   },
//   {
//     id: 13,
//     question: "You're implementing infinite scroll for 1M+ items with jump-to-position functionality. What's the most memory-efficient approach?",
//     options: [
//       "Virtualized list with windowing and scroll restoration",
//       "Pagination with seek method for deep jumps",
//       "Cursor-based pagination with position tracking",
//       "All items loaded with intersection observer"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Windowing renders only visible items, scroll restoration maintains position, memory usage stays constant."
//   },
//   {
//     id: 14,
//     question: "Your app needs to work offline with background sync. Users should be able to queue actions when offline. What's the best PWA strategy?",
//     options: [
//       "Service Worker with Background Sync API",
//       "IndexedDB with periodic sync checks",
//       "LocalStorage with online/offline detection",
//       "Workbox with network-first strategy"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Background Sync API queues requests when offline, automatically retries when connection returns."
//   },
//   {
//     id: 15,
//     question: "You need to implement a payment flow with 3D Secure. The page must not refresh during authentication. What's the best approach?",
//     options: [
//       "Stripe Elements with iframe and redirect handling",
//       "Custom form with postMessage communication",
//       "Popup window with message passing",
//       "Server-side redirect with callback URL"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Stripe Elements handles 3D Secure in iframe, no page refresh, proper redirect handling within payment flow."
//   },
//   {
//     id: 16,
//     question: "Your app has sensitive admin routes that should only be accessible from specific IP ranges. What's the most secure implementation?",
//     options: [
//       "Middleware with IP whitelist + environment validation",
//       "getServerSideProps with IP checking",
//       "API route with IP-based authentication",
//       "Edge Function with firewall rules"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Middleware runs earliest, blocks unauthorized IPs before any processing, combined with env validation for security."
//   },
//   {
//     id: 17,
//     question: "You're building a multi-step form wizard with progress saving. User can close browser and resume later. What's the best state management strategy?",
//     options: [
//       "URL query params + localStorage + database",
//       "React Context with sessionStorage",
//       "Redux with persistence middleware",
//       "Custom hook with IndexedDB"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "URL params enable deep linking, localStorage for temporary storage, database for long-term persistence."
//   },
//   {
//     id: 18,
//     question: "Your app needs to display 1000+ markers on a map with clustering. Performance is critical. What's the best approach?",
//     options: [
//       "Leaflet with Supercluster and virtualization",
//       "Google Maps with marker clustering",
//       "Mapbox GL with layer-based rendering",
//       "Deck.gl with WebGL optimization"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Supercluster handles clustering efficiently, Leaflet is lightweight, virtualization renders only visible area."
//   },
//   {
//     id: 19,
//     question: "You need to implement a dark mode that works with server components. It must respect OS preference and allow user override with persistence.",
//     options: [
//       "CSS Variables with cookie-based theme storage",
//       "Next Themes with provider and storage",
//       "Custom hook with localStorage and media query",
//       "CSS-in-JS with theme context"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "CSS Variables work with server components, cookies enable server-side theme reading, respects prefers-color-scheme."
//   },
//   {
//     id: 20,
//     question: "Your app has a complex data table with sorting, filtering, and pagination. It must handle 100k+ rows efficiently. What's the best solution?",
//     options: [
//       "TanStack Table with virtualized rows",
//       "Material-UI DataGrid with server-side mode",
//       "AG Grid with enterprise features",
//       "Custom table with windowing and memoization"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "TanStack Table is headless (flexible), virtualization handles large datasets, server-side operations for filtering/sorting."
//   },
//   {
//     id: 21,
//     question: "You need to implement a real-time chat with typing indicators, read receipts, and offline messages. What's the most scalable architecture?",
//     options: [
//       "WebSocket + Redis Pub/Sub + message queue",
//       "Server-Sent Events + database triggers",
//       "Polling with optimistic updates",
//       "GraphQL subscriptions with persisted queries"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "WebSocket for real-time, Redis for cross-server messaging, message queue ensures delivery and offline storage."
//   },
//   {
//     id: 22,
//     question: "Your app needs to generate PDF reports with charts and tables. Reports can be 50+ pages. What's the most performant solution?",
//     options: [
//       "Puppeteer with streaming response",
//       "React PDF renderer with chunked generation",
//       "HTML-to-PDF service with queue",
//       "Server-side rendering with print styles"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Puppeteer generates from HTML, streaming response prevents memory issues, works with React components."
//   },
//   {
//     id: 23,
//     question: "You're implementing a drag-and-drop interface with 100+ draggable items. It must be smooth on mobile devices. What's the best library/approach?",
//     options: [
//       "@dnd-kit with virtualized list",
//       "react-beautiful-dnd with performance optimizations",
//       "Custom implementation with touch events",
//       "HTML5 Drag and Drop with polyfills"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "@dnd-kit is modern, supports virtualization, touch-friendly, better performance than alternatives."
//   },
//   {
//     id: 24,
//     question: "Your app needs to handle 10,000+ concurrent WebSocket connections. How do you scale horizontally?",
//     options: [
//       "Redis adapter with sticky sessions",
//       "API Gateway with WebSocket support",
//       "Load balancer with connection migration",
//       "Database with connection pooling"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Redis shares connection state across servers, sticky sessions maintain client-server mapping, enables horizontal scaling."
//   },
//   {
//     id: 25,
//     question: "You need to implement a search across multiple content types (posts, users, products). Results must be ranked and fuzzy. What's the best search solution?",
//     options: [
//       "Algolia with instant search and ranking",
//       "Elasticsearch with custom scoring",
//       "PostgreSQL full-text search with trigrams",
//       "Meilisearch with typo tolerance"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Algolia provides instant search, ranking, typo tolerance out of the box, with React integration."
//   },
//   {
//     id: 26,
//     question: "Your app has a complex permission system with roles, groups, and resource-level permissions. What's the most maintainable implementation?",
//     options: [
//       "CASL with ability definitions and context",
//       "Custom RBAC with middleware and hooks",
//       "NextAuth.js with role-based callbacks",
//       "GraphQL directives for field-level permissions"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "CASL provides declarative permissions, works with any data structure, supports complex rules and inheritance."
//   },
//   {
//     id: 27,
//     question: "You need to implement a video player with adaptive bitrate streaming, captions, and analytics. What's the best approach?",
//     options: [
//       "Video.js with HLS.js and plugins",
//       "Native video element with MediaSource API",
//       "Cloud player with SDK integration",
//       "Custom player with MSE and EME"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Video.js supports HLS/DASH, adaptive streaming, captions, analytics plugins, and is widely compatible."
//   },
//   {
//     id: 28,
//     question: "Your app needs to send 10,000+ transactional emails daily with templates and tracking. What's the most reliable setup?",
//     options: [
//       "Resend with React Email templates",
//       "SendGrid with template engine",
//       "SES with Lambda for processing",
//       "Postmark with webhook tracking"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Resend is built for developers, React Email provides component-based templates, good deliverability and analytics."
//   },
//   {
//     id: 29,
//     question: "You're implementing a real-time dashboard with 50+ metrics updating every second. How do you prevent overwhelming the client?",
//     options: [
//       "WebSocket with throttled updates and batching",
//       "Server-Sent Events with delta compression",
//       "Polling with debounced updates",
//       "GraphQL subscriptions with query coalescing"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Throttling limits update frequency, batching reduces message count, WebSocket maintains single connection."
//   },
//   {
//     id: 30,
//     question: "Your app needs to support 100+ countries with localized pricing, taxes, and currencies. What's the best architecture?",
//     options: [
//       "Middleware with geo-IP + pricing service",
//       "Database with country-specific tables",
//       "API with locale-based pricing logic",
//       "CDN with edge-based localization"
//     ],
//     correctAnswer: 0,
//     category: "Next JS",
//     difficulty: "Hard",
//     points: 20,
//     explanation: "Middleware detects country early, pricing service handles conversions and taxes, consistent across app."
//   }
// ];
// export default nextJs;