import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import AppLayout from './components/layout/AppLayout';
import HomePage from './pages/HomePage';
import RidesPage from './pages/RidesPage';
import ProfilePage from './pages/ProfilePage';
import PrivacyLegalPage from './pages/PrivacyLegalPage';

const rootRoute = createRootRoute({
    component: AppLayout
});

const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: HomePage
});

const ridesRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/rides',
    component: RidesPage
});

const profileRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/profile',
    component: ProfilePage
});

const privacyLegalRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/privacy-legal',
    component: PrivacyLegalPage
});

const routeTree = rootRoute.addChildren([indexRoute, ridesRoute, profileRoute, privacyLegalRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
}

export default function App() {
    return <RouterProvider router={router} />;
}
