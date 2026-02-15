import { Outlet, Link, useLocation } from '@tanstack/react-router';
import { Home, Car, User, Settings } from 'lucide-react';
import AuthControls from '../auth/AuthControls';

export default function AppLayout() {
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Home', icon: Home },
        { path: '/rides', label: 'Rides', icon: Car },
        { path: '/profile', label: 'Profile', icon: User },
        { path: '/settings', label: 'Settings', icon: Settings }
    ];

    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center justify-between">
                    <Link to="/" className="flex items-center space-x-2">
                        <Car className="h-6 w-6 text-primary" />
                        <span className="text-xl font-bold">Voyello</span>
                    </Link>
                    <div className="flex items-center gap-6">
                        <nav className="hidden md:flex items-center space-x-6">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = location.pathname === item.path;
                                return (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        className={`flex items-center space-x-2 text-sm font-medium transition-colors hover:text-primary ${
                                            isActive ? 'text-primary' : 'text-muted-foreground'
                                        }`}
                                    >
                                        <Icon className="h-4 w-4" />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>
                        <AuthControls />
                    </div>
                </div>
            </header>

            <main className="flex-1">
                <Outlet />
            </main>

            <footer className="border-t bg-muted/40">
                <div className="container py-8">
                    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                        <p className="text-sm text-muted-foreground">
                            © {new Date().getFullYear()} Voyello. All rights reserved.
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Built with ❤️ using{' '}
                            <a
                                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                                    typeof window !== 'undefined' ? window.location.hostname : 'voyello'
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium underline underline-offset-4 hover:text-primary"
                            >
                                caffeine.ai
                            </a>
                        </p>
                    </div>
                </div>
            </footer>

            <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background md:hidden">
                <div className="flex items-center justify-around">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex flex-col items-center justify-center py-3 px-4 text-xs transition-colors ${
                                    isActive ? 'text-primary' : 'text-muted-foreground'
                                }`}
                            >
                                <Icon className="h-5 w-5 mb-1" />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}
