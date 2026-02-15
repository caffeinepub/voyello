import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';
import { RideOffer } from '../../backend';
import { Principal } from '@dfinity/principal';

export function useGetAvailableRides() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<RideOffer[]>({
    queryKey: ['availableRides'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAvailableRideOffers();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetDriverActiveRides() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<RideOffer[]>({
    queryKey: ['driverActiveRides'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDriverActiveRideOffers();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useCreateRideOffer() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      startLocation: string;
      waypoints: string[];
      endLocation: string;
      departureTime: bigint;
      seatsAvailable: bigint;
      price: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createRideOffer(
        data.startLocation,
        data.waypoints,
        data.endLocation,
        data.departureTime,
        data.seatsAvailable,
        data.price,
        false
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availableRides'] });
      queryClient.invalidateQueries({ queryKey: ['driverActiveRides'] });
    },
  });
}

export function useRequestToJoinRide() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { rideId: bigint; message?: string }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.requestToJoinRide(data.rideId, data.message || null);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availableRides'] });
    },
  });
}

export function useAcceptRideRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { rideId: bigint; rider: Principal }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.acceptRideRequest(data.rideId, data.rider);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['driverActiveRides'] });
      queryClient.invalidateQueries({ queryKey: ['availableRides'] });
    },
  });
}

export function useRejectRideRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { rideId: bigint; rider: Principal }) => {
      if (!actor) throw new Error('Actor not available');
      await actor.rejectRideRequest(data.rideId, data.rider);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['driverActiveRides'] });
    },
  });
}

export function useStartRide() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (rideId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      await actor.startRide(rideId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['driverActiveRides'] });
      queryClient.invalidateQueries({ queryKey: ['availableRides'] });
    },
  });
}

export function useCompleteRide() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (rideId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      await actor.completeRide(rideId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['driverActiveRides'] });
      queryClient.invalidateQueries({ queryKey: ['availableRides'] });
    },
  });
}

export function useCancelRide() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (rideId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      await actor.cancelRide(rideId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['driverActiveRides'] });
      queryClient.invalidateQueries({ queryKey: ['availableRides'] });
    },
  });
}
