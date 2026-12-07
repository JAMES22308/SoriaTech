/**
 * Route modules, loaded on demand (route-based code splitting).
 * `preload` lets navigation links warm a page before it is clicked.
 */
export const routeModules = {
  home: () => import('@/features/home/HomePage'),
  about: () => import('@/features/about/AboutPage'),
  services: () => import('@/features/services/ServicesPage'),
  serviceDetail: () => import('@/features/services/ServiceDetailPage'),
  solutions: () => import('@/features/solutions/SolutionsPage'),
  work: () => import('@/features/work/WorkPage'),
  workDetail: () => import('@/features/work/WorkDetailPage'),
  insights: () => import('@/features/insights/InsightsPage'),
  article: () => import('@/features/insights/ArticlePage'),
  contact: () => import('@/features/contact/ContactPage'),
  privacy: () => import('@/features/legal/PrivacyPage'),
  notFound: () => import('@/pages/NotFoundPage'),
}

const pathToModule = [
  [/^\/$/, 'home'],
  [/^\/about$/, 'about'],
  [/^\/services$/, 'services'],
  [/^\/services\/.+/, 'serviceDetail'],
  [/^\/solutions$/, 'solutions'],
  [/^\/work$/, 'work'],
  [/^\/work\/.+/, 'workDetail'],
  [/^\/insights$/, 'insights'],
  [/^\/insights\/.+/, 'article'],
  [/^\/contact$/, 'contact'],
  [/^\/privacy$/, 'privacy'],
]

/** Start downloading the page for a path (used on link hover / focus). */
export function preloadRoute(path) {
  const match = pathToModule.find(([pattern]) => pattern.test(path))
  if (match) void routeModules[match[1]]()
}
