import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface RideOffer {
    id: bigint;
    status: RideStatus;
    departureTime: bigint;
    seatsAvailable: bigint;
    price: bigint;
    driver: Principal;
    route: Route;
}
export interface UserProfile {
    name: string;
    role: UserRole;
    location?: string;
}
export interface Route {
    waypoints: Array<string>;
    endLocation: string;
    startLocation: string;
}
export enum RideStatus {
    cancelled = "cancelled",
    open = "open",
    completed = "completed",
    inProgress = "inProgress"
}
export enum UserRole {
    driver = "driver",
    rider = "rider"
}
export enum UserRole__1 {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_open {
    open = "open"
}
export interface backendInterface {
    acceptRideRequest(rideId: bigint, rider: Principal): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole__1): Promise<void>;
    assignRole(user: Principal, role: UserRole__1): Promise<void>;
    cancelRide(rideId: bigint): Promise<void>;
    completeRide(rideId: bigint): Promise<void>;
    createProfile(name: string, location: string, role: UserRole): Promise<void>;
    createRideOffer(startLocation: string, waypoints: Array<string>, endLocation: string, departureTime: bigint, seatsAvailable: bigint, price: bigint, fullyCompatibleApisOnly: boolean): Promise<{
        status: Variant_open;
        departureTime: bigint;
        rideId: bigint;
        seatsAvailable: bigint;
        price: bigint;
        driver: Principal;
        route: {
            waypoints: Array<string>;
            endLocation: string;
            startLocation: string;
        };
    }>;
    getActiveRideOffers(): Promise<Array<RideOffer>>;
    getAllRideOffers(): Promise<Array<RideOffer>>;
    getAvailableRideOffers(): Promise<Array<RideOffer>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole__1>;
    getDriverActiveRideOffers(): Promise<Array<RideOffer>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    rejectRideRequest(rideId: bigint, rider: Principal): Promise<void>;
    requestToJoinRide(rideId: bigint, message: string | null): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    startRide(rideId: bigint): Promise<void>;
    updateProfile(name: string, location: string | null): Promise<void>;
}
