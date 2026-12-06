import { lazy } from 'react'
import { createBrowserRouter } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { RouteError } from '@/pages/RouteError'
import { routeModules } from './routes'

const Home = lazy(routeModules.home)
const About = lazy(routeModules.about)
const Services = lazy(routeModules.services)
const ServiceDetail = lazy(routeModules.serviceDetail)
const Solutions = lazy(routeModules.solutions)
const Work = lazy(routeModules.work)
const WorkDetail = lazy(routeModules.workDetail)
const Insights = lazy(routeModules.insights)
const Article = lazy(routeModules.article)
const Contact = lazy(routeModules.contact)
const Privacy = lazy(routeModules.privacy)
const NotFound = lazy(routeModules.notFound)

export const routes = [
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteError,
    children: [
      { index: true, Component: Home },
      { path: 'about', Component: About },
      { path: 'services', Component: Services },
      { path: 'services/:slug', Component: ServiceDetail },
      { path: 'solutions', Component: Solutions },
      { path: 'work', Component: Work },
      { path: 'work/:slug', Component: WorkDetail },
      { path: 'insights', Component: Insights },
      { path: 'insights/:slug', Component: Article },
      { path: 'contact', Component: Contact },
      { path: 'privacy', Component: Privacy },
      { path: '*', Component: NotFound },
    ],
  },
]

export const router = createBrowserRouter(routes)
