import { Link } from '@tanstack/react-router';
import { Car, Shield, DollarSign, Leaf, ArrowRight, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetDriverActiveRides } from '../features/rides/useRides';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomePage() {
    const { identity } = useInternetIdentity();
    const isAuthenticated = !!identity;
    const { data: activeRides, isLoading } = useGetDriverActiveRides();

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
            <section className="flex flex-col items-center text-center space-y-6 mb-12">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                    Welcome to <span className="text-primary">Voyello</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                    Community-driven carpooling made simple, safe, and sustainable. Share rides, save money, and reduce
                    your carbon footprint.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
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
            </section>

            {isAuthenticated && (
                <section className="mb-12">
                    <Card>
                        <CardHeader>
                            <CardTitle>Your Active Rides</CardTitle>
                            <CardDescription>Manage your upcoming rides and requests</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isLoading ? (
                                <div className="space-y-3">
                                    <Skeleton className="h-20 w-full" />
                                    <Skeleton className="h-20 w-full" />
                                </div>
                            ) : activeRides && activeRides.length > 0 ? (
                                <div className="space-y-3">
                                    {activeRides.slice(0, 3).map((ride) => {
                                        const departureDate = new Date(Number(ride.departureTime) / 1000000);
                                        return (
                                            <div
                                                key={Number(ride.id)}
                                                className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                                            >
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 font-medium">
                                                        <MapPin className="h-4 w-4 text-primary" />
                                                        {ride.route.startLocation} → {ride.route.endLocation}
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <Calendar className="h-3 w-3" />
                                                        {departureDate.toLocaleDateString()} at{' '}
                                                        {departureDate.toLocaleTimeString([], {
                                                            hour: '2-digit',
                                                            minute: '2-digit',
                                                        })}
                                                    </div>
                                                </div>
                                                <Button asChild variant="ghost" size="sm">
                                                    <Link to="/rides">View Details</Link>
                                                </Button>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-muted-foreground">
                                    <p>No active rides yet.</p>
                                    <Button asChild variant="link" className="mt-2">
                                        <Link to="/rides">Create your first ride offer</Link>
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </section>
            )}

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
