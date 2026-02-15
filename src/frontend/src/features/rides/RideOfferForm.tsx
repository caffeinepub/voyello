import { useState } from 'react';
import { useCreateRideOffer } from './useRides';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

export default function RideOfferForm() {
  const [startLocation, setStartLocation] = useState('');
  const [endLocation, setEndLocation] = useState('');
  const [waypoints, setWaypoints] = useState<string[]>([]);
  const [waypointInput, setWaypointInput] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  const [seats, setSeats] = useState('1');
  const [price, setPrice] = useState('0');

  const createRide = useCreateRideOffer();

  const addWaypoint = () => {
    if (waypointInput.trim()) {
      setWaypoints([...waypoints, waypointInput.trim()]);
      setWaypointInput('');
    }
  };

  const removeWaypoint = (index: number) => {
    setWaypoints(waypoints.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!startLocation || !endLocation || !departureDate || !departureTime) {
      toast.error('Please fill in all required fields');
      return;
    }

    const dateTime = new Date(`${departureDate}T${departureTime}`);
    const timestamp = BigInt(dateTime.getTime() * 1000000); // Convert to nanoseconds

    try {
      await createRide.mutateAsync({
        startLocation,
        waypoints,
        endLocation,
        departureTime: timestamp,
        seatsAvailable: BigInt(seats),
        price: BigInt(price),
      });

      toast.success('Ride offer created successfully!');
      
      // Reset form
      setStartLocation('');
      setEndLocation('');
      setWaypoints([]);
      setWaypointInput('');
      setDepartureDate('');
      setDepartureTime('');
      setSeats('1');
      setPrice('0');
    } catch (error: any) {
      toast.error(error.message || 'Failed to create ride offer');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Ride Offer</CardTitle>
        <CardDescription>Share your ride with others and split costs</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="startLocation">Start Location *</Label>
            <Input
              id="startLocation"
              value={startLocation}
              onChange={(e) => setStartLocation(e.target.value)}
              placeholder="e.g., San Francisco, CA"
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Waypoints (Optional)</Label>
            <div className="flex gap-2">
              <Input
                value={waypointInput}
                onChange={(e) => setWaypointInput(e.target.value)}
                placeholder="Add a stop along the way"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addWaypoint())}
              />
              <Button type="button" onClick={addWaypoint} size="icon" variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            {waypoints.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {waypoints.map((waypoint, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-1 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
                  >
                    {waypoint}
                    <button
                      type="button"
                      onClick={() => removeWaypoint(index)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="endLocation">End Location *</Label>
            <Input
              id="endLocation"
              value={endLocation}
              onChange={(e) => setEndLocation(e.target.value)}
              placeholder="e.g., Los Angeles, CA"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="departureDate">Departure Date *</Label>
              <Input
                id="departureDate"
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="departureTime">Departure Time *</Label>
              <Input
                id="departureTime"
                type="time"
                value={departureTime}
                onChange={(e) => setDepartureTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="seats">Available Seats *</Label>
              <Input
                id="seats"
                type="number"
                min="1"
                max="8"
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price per Seat ($)</Label>
              <Input
                id="price"
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={createRide.isPending}>
            {createRide.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              'Create Ride Offer'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
