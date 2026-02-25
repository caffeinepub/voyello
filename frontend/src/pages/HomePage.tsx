import { Link } from '@tanstack/react-router';
import { Car, Shield, DollarSign, Leaf, ArrowRight, Download, MessageCircle } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Button } from '@/components/ui/button';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function HomePage() {
    const { identity } = useInternetIdentity();
    const isAuthenticated = !!identity;

    const features = [
        {
            icon: Car,
            title: 'Smart Matching',
            description: 'AI-powered route matching connects you with the perfect carpool partners.'
        },
        {
            icon: Shield,
            title: 'Safe & Verified',
            description: 'Trust scores and verification badges ensure a secure ride-sharing experience.'
        },
        {
            icon: DollarSign,
            title: 'Fair Cost Splitting',
            description: 'Transparent fuel cost calculations make sharing expenses simple and fair.'
        },
        {
            icon: Leaf,
            title: 'Eco-Friendly',
            description: 'Track your carbon savings and contribute to a sustainable future.'
        }
    ];

    return (
        <div className="container py-8 md:py-12 pb-24 md:pb-12">
            {/* Hero Section */}
            <section className="flex flex-col items-center text-center space-y-6 mb-12">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                    Welcome to <span className="text-primary">Voyello</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                    Community-driven carpooling made simple, safe, and sustainable. Share rides, save money, and reduce
                    your carbon footprint.
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 mt-2">
                    <Button asChild size="lg">
                        <Link to="/rides">
                            Find a Ride
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                        <Link to="/rides">
                            Offer a Ride
                            <Car className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>

                {/* App Download & WhatsApp Bot */}
                <div className="flex flex-col sm:flex-row gap-3 mt-2">
                    <Button
                        size="lg"
                        variant="secondary"
                        className="gap-2"
                        onClick={() => window.open('#download-app', '_blank')}
                    >
                        <Download className="h-5 w-5" />
                        Download App
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="gap-2 border-green-600 text-green-700 hover:bg-green-50 dark:text-green-400 dark:border-green-500 dark:hover:bg-green-950"
                        onClick={() => window.open('https://wa.me/911800000000', '_blank')}
                    >
                        <SiWhatsapp className="h-5 w-5" />
                        WhatsApp Bot
                    </Button>
                </div>
            </section>

            {/* Login prompt for unauthenticated users */}
            {!isAuthenticated && (
                <section className="mb-12 p-8 rounded-lg border-2 border-dashed bg-muted/20 text-center">
                    <h2 className="text-2xl font-semibold mb-2">Ready to get started?</h2>
                    <p className="text-muted-foreground mb-4">
                        Log in to create ride offers, join rides, and connect with your community.
                    </p>
                    <p className="text-sm text-muted-foreground">
                        You can browse available rides without logging in.
                    </p>
                </section>
            )}

            {/* Feature Highlights */}
            <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                        <div
                            key={feature.title}
                            className="flex flex-col items-center text-center p-6 rounded-lg border bg-card hover:shadow-md transition-shadow"
                        >
                            <div className="mb-4 p-3 rounded-full bg-primary/10">
                                <Icon className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                    );
                })}
            </section>
        </div>
    );
}
