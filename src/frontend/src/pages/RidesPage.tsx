import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetAvailableRides, useGetDriverActiveRides } from '../features/rides/useRides';
import RideOfferForm from '../features/rides/RideOfferForm';
import RidesSearchBar from '../features/rides/RidesSearchBar';
import RideCard from '../features/rides/RideCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Car, AlertCircle } from 'lucide-react';

export default function RidesPage() {
    const { identity } = useInternetIdentity();
    const isAuthenticated = !!identity;
    const [searchQuery, setSearchQuery] = useState({ start: '', end: '' });

    const {
        data: availableRides,
        isLoading: loadingAvailable,
        error: errorAvailable,
    } = useGetAvailableRides();

    const {
        data: driverRides,
        isLoading: loadingDriver,
        error: errorDriver,
    } = useGetDriverActiveRides();

    const filteredRides = availableRides?.filter((ride) => {
        if (!searchQuery.start && !searchQuery.end) return true;
        const matchesStart = !searchQuery.start || 
            ride.route.startLocation.toLowerCase().includes(searchQuery.start.toLowerCase());
        const matchesEnd = !searchQuery.end || 
            ride.route.endLocation.toLowerCase().includes(searchQuery.end.toLowerCase());
        return matchesStart && matchesEnd;
    });

    if (!isAuthenticated) {
        return (
            <div className="container py-8 md:py-12 pb-24 md:pb-12">
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Find a Ride</h1>
                    <p className="text-muted-foreground">Please log in to view and create ride offers.</p>
                </div>
                <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        You need to be logged in to access ride features. Click the Login button in the header to get started.
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    return (
        <div className="container py-8 md:py-12 pb-24 md:pb-12">
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Rides</h1>
                <p className="text-muted-foreground">Find rides or offer your own</p>
            </div>

            <Tabs defaultValue="find" className="space-y-6">
                <TabsList className="grid w-full max-w-md grid-cols-3">
                    <TabsTrigger value="find">Find Rides</TabsTrigger>
                    <TabsTrigger value="offer">Offer Ride</TabsTrigger>
                    <TabsTrigger value="my-rides">My Rides</TabsTrigger>
                </TabsList>

                <TabsContent value="find" className="space-y-6">
                    <RidesSearchBar onSearch={setSearchQuery} />

                    {errorAvailable && (
                        <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>
                                {(errorAvailable as Error).message || 'Failed to load rides'}
                            </AlertDescription>
                        </Alert>
                    )}

                    {loadingAvailable ? (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {[1, 2, 3].map((i) => (
                                <Skeleton key={i} className="h-64" />
                            ))}
                        </div>
                    ) : filteredRides && filteredRides.length > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {filteredRides.map((ride) => (
                                <RideCard key={Number(ride.id)} ride={ride} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center min-h-[300px] rounded-lg border-2 border-dashed bg-muted/20 p-8 text-center">
                            <Car className="h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-xl font-semibold mb-2">No rides found</h3>
                            <p className="text-muted-foreground">
                                {searchQuery.start || searchQuery.end
                                    ? 'Try adjusting your search criteria'
                                    : 'Be the first to offer a ride!'}
                            </p>
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="offer">
                    <RideOfferForm />
                </TabsContent>

                <TabsContent value="my-rides" className="space-y-6">
                    {errorDriver && (
                        <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>
                                {(errorDriver as Error).message || 'Failed to load your rides'}
                            </AlertDescription>
                        </Alert>
                    )}

                    {loadingDriver ? (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {[1, 2].map((i) => (
                                <Skeleton key={i} className="h-64" />
                            ))}
                        </div>
                    ) : driverRides && driverRides.length > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {driverRides.map((ride) => (
                                <RideCard key={Number(ride.id)} ride={ride} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center min-h-[300px] rounded-lg border-2 border-dashed bg-muted/20 p-8 text-center">
                            <Car className="h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-xl font-semibold mb-2">No active rides</h3>
                            <p className="text-muted-foreground">
                                Create a ride offer to start sharing your journey
                            </p>
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
}
