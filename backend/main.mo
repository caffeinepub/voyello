import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // DATA STRUCTURES

  type RideStatus = {
    #open;
    #inProgress;
    #completed;
    #cancelled;
  };

  type UserRole = {
    #driver;
    #rider;
  };

  public type UserProfile = {
    name : Text;
    location : ?Text;
    role : UserRole;
  };

  type Route = {
    startLocation : Text;
    waypoints : [Text];
    endLocation : Text;
  };

  type RideOffer = {
    id : Nat;
    driver : Principal;
    route : Route;
    departureTime : Int;
    seatsAvailable : Nat;
    price : Nat;

    status : RideStatus;
  };

  public type RideRequest = {
    rideId : Nat;
    rider : Principal;
    message : ?Text;
  };

  // STATE
  var nextRideId = 1;

  // ** Use component as per instructions **
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let userProfiles = Map.empty<Principal, UserProfile>();
  let rideOffers = Map.empty<Nat, RideOffer>();
  let rideRequests = Map.empty<Nat, List.List<RideRequest>>();

  // USER PROFILE MANAGEMENT

  public shared ({ caller }) func createProfile(name : Text, location : Text, role : UserRole) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create profiles");
    };
    if (userProfiles.containsKey(caller)) {
      Runtime.trap("Profile already exists");
    };
    let profile : UserProfile = {
      name;
      location = ?location;
      role;
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func updateProfile(name : Text, location : ?Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update profiles");
    };
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?profile) {
        let updatedProfile = {
          profile with
          name;
          location;
        };
        userProfiles.add(caller, updatedProfile);
      };
    };
  };

  // RIDE OFFER MANAGEMENT

  public shared ({ caller }) func createRideOffer(
    startLocation : Text,
    waypoints : [Text],
    endLocation : Text,
    departureTime : Int,
    seatsAvailable : Nat,
    price : Nat,
    fullyCompatibleApisOnly : Bool,
  ) : async {
    rideId : Nat;
    driver : Principal;
    route : {
      startLocation : Text;
      waypoints : [Text];
      endLocation : Text;
    };
    departureTime : Int;
    seatsAvailable : Nat;
    price : Nat;
    status : { #open };
  } {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create ride offers");
    };
    let route = { startLocation; waypoints; endLocation };
    let rideOffer = {
      id = nextRideId;
      driver = caller;
      route;
      departureTime;
      seatsAvailable;
      price;
      status = #open;
    };
    rideOffers.add(nextRideId, rideOffer);
    let mappedRideOffer = {
      rideId = nextRideId;
      driver = caller;
      route;
      departureTime;
      seatsAvailable;
      price;
      status = #open;
    };
    nextRideId += 1;
    mappedRideOffer;
  };

  public query ({ caller }) func getAllRideOffers() : async [RideOffer] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view ride offers");
    };
    rideOffers.values().toArray();
  };

  public query ({ caller }) func getActiveRideOffers() : async [RideOffer] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view ride offers");
    };
    rideOffers.values().toArray().filter(func(offer) { offer.status == #open });
  };

  public query ({ caller }) func getAvailableRideOffers() : async [RideOffer] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view ride offers");
    };
    rideOffers.values().toArray().filter(
      func(offer) {
        offer.seatsAvailable > 0 and offer.status == #open
      }
    );
  };

  public query ({ caller }) func getDriverActiveRideOffers() : async [RideOffer] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view ride offers");
    };
    let offers = rideOffers.values().toArray();
    offers.filter(
      func(offer) {
        offer.driver == caller and offer.status == #open;
      }
    );
  };

  // RIDE REQUEST MANAGEMENT

  public shared ({ caller }) func requestToJoinRide(rideId : Nat, message : ?Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can request to join rides");
    };
    switch (rideOffers.get(rideId)) {
      case (null) { Runtime.trap("Ride offer not found") };
      case (?ride) {
        switch (userProfiles.get(caller)) {
          case (null) { Runtime.trap("Profile not found") };
          case (?profile) {
            let rideRequest : RideRequest = {
              rideId;
              rider = caller;
              message;
            };
            switch (rideRequests.get(rideId)) {
              case (null) {
                let newRequests = List.empty<RideRequest>();
                newRequests.add(rideRequest);
                rideRequests.add(rideId, newRequests);
              };
              case (?requests) {
                requests.add(rideRequest);
              };
            };
          };
        };
      };
    };
  };

  public shared ({ caller }) func acceptRideRequest(rideId : Nat, rider : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can accept ride requests");
    };
    switch (rideOffers.get(rideId)) {
      case (null) { Runtime.trap("Ride offer not found") };
      case (?ride) {
        if (ride.driver != caller) {
          Runtime.trap("Only driver can accept requests");
        };
        switch (rideRequests.get(rideId)) {
          case (null) { Runtime.trap("No pending requests") };
          case (?requests) {
            let filteredRequests = requests.filter(
              func(request) {
                request.rider != rider
              }
            );
            rideRequests.add(rideId, filteredRequests);

            let newSeats = if (ride.seatsAvailable >= 1) {
              ride.seatsAvailable - 1;
            } else { 0 };
            let updatedRide = { ride with seatsAvailable = newSeats };
            rideOffers.add(rideId, updatedRide);
          };
        };
      };
    };
  };

  public shared ({ caller }) func rejectRideRequest(rideId : Nat, rider : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can reject ride requests");
    };
    switch (rideOffers.get(rideId)) {
      case (null) { Runtime.trap("Ride offer not found") };
      case (?ride) {
        if (ride.driver != caller) {
          Runtime.trap("Only driver can reject requests");
        };
        switch (rideRequests.get(rideId)) {
          case (null) { Runtime.trap("No pending requests") };
          case (?requests) {
            let filteredRequests = requests.filter(
              func(request) {
                request.rider != rider
              }
            );
            rideRequests.add(rideId, filteredRequests);
          };
        };
      };
    };
  };

  // RIDE LIFECYCLE MANAGEMENT

  public shared ({ caller }) func startRide(rideId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can start rides");
    };
    switch (rideOffers.get(rideId)) {
      case (null) { Runtime.trap("Ride offer not found") };
      case (?ride) {
        if (ride.driver != caller) {
          Runtime.trap("Only the driver can start the ride");
        };
        let updatedRide = { ride with status = #inProgress };
        rideOffers.add(rideId, updatedRide);
      };
    };
  };

  public shared ({ caller }) func completeRide(rideId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can complete rides");
    };
    switch (rideOffers.get(rideId)) {
      case (null) { Runtime.trap("Ride offer not found") };
      case (?ride) {
        if (ride.driver != caller) {
          Runtime.trap("Only the driver can complete the ride");
        };
        let updatedRide = { ride with status = #completed };
        rideOffers.add(rideId, updatedRide);
      };
    };
  };

  public shared ({ caller }) func cancelRide(rideId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can cancel rides");
    };
    switch (rideOffers.get(rideId)) {
      case (null) { Runtime.trap("Ride offer not found") };
      case (?ride) {
        if (ride.driver != caller) {
          Runtime.trap("Only the driver can cancel the ride");
        };
        let updatedRide = { ride with status = #cancelled };
        rideOffers.add(rideId, updatedRide);
      };
    };
  };

  // ACCESS CONTROL - ADMIN FUNCTION

  public shared ({ caller }) func assignRole(user : Principal, role : AccessControl.UserRole) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    AccessControl.assignRole(accessControlState, caller, user, role);
  };
};
