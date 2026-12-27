import { createBrowserRouter } from 'react-router'
import PageLayout from '../components/layout/PageLayout.jsx'
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx'
import HomePage from '../pages/HomePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import RouteError from '../pages/RouteError.jsx'

const page = (load) => async () => ({ Component: (await load()).default })

// Home comes with the first download. Every other page is fetched when it is opened.
export const router = createBrowserRouter([
  {
    element: <PageLayout />,
    errorElement: <RouteError />,
    HydrateFallback: LoadingSpinner,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', lazy: page(() => import('../pages/AboutPage.jsx')) },
      { path: 'skills', lazy: page(() => import('../pages/SkillsPage.jsx')) },
      { path: 'projects', lazy: page(() => import('../pages/ProjectsPage.jsx')) },
      { path: 'projects/:slug', lazy: page(() => import('../pages/ProjectDetailsPage.jsx')) },
      { path: 'journey', lazy: page(() => import('../pages/JourneyPage.jsx')) },
      { path: 'resume', lazy: page(() => import('../pages/ResumePage.jsx')) },
      { path: 'contact', lazy: page(() => import('../pages/ContactPage.jsx')) },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
