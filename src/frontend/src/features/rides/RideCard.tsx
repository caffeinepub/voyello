import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, Users, DollarSign, Loader2 } from 'lucide-react';
import type { RideOffer } from '../../backend';
import { getRideStatusLabel, getRideStatusColor } from './types';
import { useRequestToJoinRide, useStartRide, useCompleteRide, useCancelRide } from './useRides';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { toast } from 'sonner';

interface RideCardProps {
  ride: RideOffer;
}

export default function RideCard({ ride }: RideCardProps) {
  const { identity } = useInternetIdentity();
  const requestToJoin = useRequestToJoinRide();
  const startRide = useStartRide();
  const completeRide = useCompleteRide();
  const cancelRide = useCancelRide();

  const isDriver = identity?.getPrincipal().toString() === ride.driver.toString();
  const departureDate = new Date(Number(ride.departureTime) / 1000000);

  const handleRequestToJoin = async () => {
    try {
      await requestToJoin.mutateAsync({ rideId: ride.id });
      toast.success('Join request sent successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to send join request');
    }
  };

  const handleStartRide = async () => {
    try {
      await startRide.mutateAsync(ride.id);
      toast.success('Ride started!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to start ride');
    }
  };

  const handleCompleteRide = async () => {
    try {
      await completeRide.mutateAsync(ride.id);
      toast.success('Ride completed!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to complete ride');
    }
  };

  const handleCancelRide = async () => {
    try {
      await cancelRide.mutateAsync(ride.id);
      toast.success('Ride cancelled');
    } catch (error: any) {
      toast.error(error.message || 'Failed to cancel ride');
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span className="font-semibold">{ride.route.startLocation}</span>
            </div>
            {ride.route.waypoints.length > 0 && (
              <div className="ml-6 text-sm text-muted-foreground">
                via {ride.route.waypoints.join(', ')}
              </div>
            )}
            <div className="flex items-center gap-2 ml-6">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="font-semibold">{ride.route.endLocation}</span>
            </div>
          </div>
          <Badge className={getRideStatusColor(ride.status)}>
            {getRideStatusLabel(ride.status)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            {departureDate.toLocaleDateString()} at {departureDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span>{Number(ride.seatsAvailable)} seats available</span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span>${Number(ride.price)} per seat</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        {!isDriver && ride.status === 'open' && ride.seatsAvailable > 0n && (
          <Button
            onClick={handleRequestToJoin}
            disabled={requestToJoin.isPending}
            className="flex-1"
          >
            {requestToJoin.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Requesting...
              </>
            ) : (
              'Request to Join'
            )}
          </Button>
        )}
        {isDriver && ride.status === 'open' && (
          <>
            <Button
              onClick={handleStartRide}
              disabled={startRide.isPending}
              className="flex-1"
            >
              {startRide.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Start Ride'
              )}
            </Button>
            <Button
              onClick={handleCancelRide}
              disabled={cancelRide.isPending}
              variant="outline"
              className="flex-1"
            >
              {cancelRide.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Cancel'
              )}
            </Button>
          </>
        )}
        {isDriver && ride.status === 'inProgress' && (
          <Button
            onClick={handleCompleteRide}
            disabled={completeRide.isPending}
            className="flex-1"
          >
            {completeRide.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Completing...
              </>
            ) : (
              'Complete Ride'
            )}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
