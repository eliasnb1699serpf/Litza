import Array "mo:core/Array";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import OQL "mo:caffeineai-oql";
import Expose "mo:caffeineai-oql/Expose";
import Entity "mo:caffeineai-oql/Entity";
import MapEntity "mo:caffeineai-oql/MapEntity";
import ArrayEntity "mo:caffeineai-oql/ArrayEntity";
import RecordValue "mo:caffeineai-oql/RecordValue";
import NatValue "mo:caffeineai-oql/NatValue";
import TextValue "mo:caffeineai-oql/TextValue";
import IntValue "mo:caffeineai-oql/IntValue";
import BoolValue "mo:caffeineai-oql/BoolValue";
import Types "types/content";
import ContentApi "mixins/content-api";
import ContentLib "lib/content";

actor {
  let accessControlState : AccessControl.AccessControlState;
  let bookingRequests : Map.Map<Nat, Types.BookingRequest>;
  let nextRequestId : { var next : Nat };

  include MixinAuthorization(accessControlState, null);
  include ContentApi(bookingRequests, nextRequestId, accessControlState);

  include Expose({
    entities = [
      // Solicitudes de consulta — datos privados del despacho, solo el
      // controlador (agente de datos) los lee.
      bookingRequests.toEntity("bookingRequest", "BookingRequest", "id")
        .sample({ id = 0; name = ""; contact = ""; service = ""; preferredTime = ""; message = ""; createdAt = 0; handled = false })
        .controllerOnly()
        .build(),
      // Contenido público del despacho — visible para cualquier visitante.
      ContentLib.services.toEntity<Types.Service>("service", "Service", "id")
        .sample({ id = 0; name = ""; description = ""; price = ""; duration = "" })
        .public_()
        .build(),
      ContentLib.team.toEntity<Types.TeamMember>("teamMember", "TeamMember", "id")
        .sample({ id = 0; name = ""; role = ""; bio = ""; photo = "" })
        .public_()
        .build(),
      ContentLib.testimonials.toEntity<Types.Testimonial>("testimonial", "Testimonial", "id")
        .sample({ id = 0; author = ""; quote = "" })
        .public_()
        .build(),
      ContentLib.gallery.toEntity<Types.GalleryImage>("galleryImage", "GalleryImage", "id")
        .sample({ id = 0; url = ""; caption = "" })
        .public_()
        .build(),
      // Información del despacho — registro único con horarios unidos.
      OQL.Entity.manual<Types.BusinessInfo>("businessInfo", func () = [ContentLib.businessInfo].values(), "BusinessInfo", "name")
        .payload("name", func b = b.name)
        .payload("tagline", func b = b.tagline)
        .payload("phone", func b = b.phone)
        .payload("email", func b = b.email)
        .payload("address", func b = b.address)
        .payload("openingHours", func b = b.openingHours.map(func h = h.days # ": " # h.hours).values().join("; "))
        .public_()
        .build(),
    ];
  });
};
