import { useState, useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../features/profile/useProfile';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { User, AlertCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { UserProfile, UserRole } from '../backend';

export default function ProfilePage() {
    const { identity } = useInternetIdentity();
    const isAuthenticated = !!identity;
    const { data: userProfile, isLoading, isFetched, error } = useGetCallerUserProfile();
    const saveProfile = useSaveCallerUserProfile();

    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [role, setRole] = useState<UserRole>(UserRole.rider);

    useEffect(() => {
        if (userProfile) {
            setName(userProfile.name);
            setLocation(userProfile.location || '');
            setRole(userProfile.role);
        }
    }, [userProfile]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) {
            toast.error('Please enter your name');
            return;
        }

        try {
            await saveProfile.mutateAsync({
                name: name.trim(),
                location: location.trim() || undefined,
                role,
            });
            toast.success('Profile saved successfully!');
        } catch (error: any) {
            toast.error(error.message || 'Failed to save profile');
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="container py-8 md:py-12 pb-24 md:pb-12">
                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Profile</h1>
                    <p className="text-muted-foreground">Manage your account information and preferences.</p>
                </div>
                <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        Please log in to view and edit your profile.
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    const showProfileSetup = isAuthenticated && !isLoading && isFetched && userProfile === null;

    return (
        <div className="container py-8 md:py-12 pb-24 md:pb-12">
            <div className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Profile</h1>
                <p className="text-muted-foreground">Manage your account information and preferences.</p>
            </div>

            <div className="max-w-2xl">
                {error && (
                    <Alert variant="destructive" className="mb-6">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                            {(error as Error).message || 'Failed to load profile'}
                        </AlertDescription>
                    </Alert>
                )}

                {isLoading ? (
                    <Card>
                        <CardHeader>
                            <Skeleton className="h-6 w-32" />
                            <Skeleton className="h-4 w-48" />
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </CardContent>
                    </Card>
                ) : (
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                {showProfileSetup ? 'Create Your Profile' : 'Edit Profile'}
                            </CardTitle>
                            <CardDescription>
                                {showProfileSetup
                                    ? 'Tell us a bit about yourself to get started'
                                    : 'Update your personal information'}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Name *</Label>
                                    <Input
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="location">Location</Label>
                                    <Input
                                        id="location"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        placeholder="e.g., San Francisco, CA"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label>I am a *</Label>
                                    <RadioGroup value={role} onValueChange={(value) => setRole(value as UserRole)}>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value={UserRole.driver} id="driver" />
                                            <Label htmlFor="driver" className="font-normal cursor-pointer">
                                                Driver - I want to offer rides
                                            </Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value={UserRole.rider} id="rider" />
                                            <Label htmlFor="rider" className="font-normal cursor-pointer">
                                                Rider - I want to find rides
                                            </Label>
                                        </div>
                                    </RadioGroup>
                                </div>

                                <Button type="submit" className="w-full" disabled={saveProfile.isPending}>
                                    {saveProfile.isPending ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        'Save Profile'
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {userProfile && (
                    <Card className="mt-6">
                        <CardHeader>
                            <CardTitle>Account Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center gap-2 text-sm">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">Name:</span>
                                <span>{userProfile.name}</span>
                            </div>
                            {userProfile.location && (
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="font-medium">Location:</span>
                                    <span>{userProfile.location}</span>
                                </div>
                            )}
                            <div className="flex items-center gap-2 text-sm">
                                <span className="font-medium">Role:</span>
                                <span className="capitalize">{userProfile.role}</span>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
