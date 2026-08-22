import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/content";
import ContentLib "../lib/content";

mixin (
  bookingRequests : Map.Map<Nat, Types.BookingRequest>,
  nextRequestId : { var next : Nat },
  accessControlState : AccessControl.AccessControlState,
) {
  public query func getBusinessInfo() : async Types.BusinessInfo {
    ContentLib.businessInfo;
  };

  public query func getServices() : async [Types.Service] {
    ContentLib.services;
  };

  public query func getTeam() : async [Types.TeamMember] {
    ContentLib.team;
  };

  public query func getTestimonials() : async [Types.Testimonial] {
    ContentLib.testimonials;
  };

  public query func getGallery() : async [Types.GalleryImage] {
    ContentLib.gallery;
  };

  public shared func submitBookingRequest(name : Text, contact : Text, service : Text, preferredTime : Text, message : Text) : async Nat {
    ContentLib.validateBookingRequest(name, contact);

    let request : Types.BookingRequest = {
      id = nextRequestId.next;
      name;
      contact;
      service;
      preferredTime;
      message;
      createdAt = Time.now();
      handled = false;
    };

    bookingRequests.add(request.id, request);
    nextRequestId.next += 1;
    request.id;
  };

  public shared query ({ caller }) func listBookingRequests() : async [Types.BookingRequest] {
    requireAdmin(caller);
    bookingRequests.values().toArray();
  };

  public shared ({ caller }) func setBookingRequestHandled(id : Nat, handled : Bool) : async () {
    requireAdmin(caller);
    switch (bookingRequests.get(id)) {
      case (null) { Runtime.trap("Solicitud de consulta no encontrada") };
      case (?request) {
        bookingRequests.add(id, { request with handled = handled });
      };
    };
  };

  public shared ({ caller }) func deleteBookingRequest(id : Nat) : async () {
    requireAdmin(caller);
    bookingRequests.remove(id);
  };

  func requireAdmin(caller : Principal) {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("No autorizado: se requiere acceso de administrador");
    };
  };
};
