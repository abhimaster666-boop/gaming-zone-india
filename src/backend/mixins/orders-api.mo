import CommonTypes "../types/common";
import UserTypes "../types/users";
import ListingTypes "../types/listings";
import OrderTypes "../types/orders";
import OrderLib "../lib/orders";
import Map "mo:core/Map";

mixin (
  orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  disputes : Map.Map<CommonTypes.DisputeId, OrderTypes.Dispute>,
  listings : Map.Map<CommonTypes.ListingId, ListingTypes.Listing>,
  users : Map.Map<CommonTypes.UserId, UserTypes.User>,
  nextOrderId : { var count : Nat },
  nextDisputeId : { var count : Nat },
) {

  public shared ({ caller }) func purchaseListing(req : OrderTypes.CreateOrderRequest) : async OrderTypes.OrderPublic {
    OrderLib.createOrder(orders, listings, users, nextOrderId, caller, req);
  };

  public shared ({ caller }) func confirmDelivery(orderId : CommonTypes.OrderId) : async ?OrderTypes.OrderPublic {
    OrderLib.confirmOrder(orders, caller, orderId);
  };

  public shared ({ caller }) func raiseDispute(orderId : CommonTypes.OrderId, reason : Text) : async ?OrderTypes.DisputePublic {
    OrderLib.raiseDispute(orders, disputes, nextDisputeId, caller, orderId, reason);
  };

  public shared ({ caller }) func resolveDispute(req : OrderTypes.ResolveDisputeRequest) : async ?OrderTypes.DisputePublic {
    OrderLib.resolveDispute(orders, disputes, users, caller, req);
  };

  public query ({ caller }) func getMyPurchases() : async [OrderTypes.OrderPublic] {
    OrderLib.getBuyerOrders(orders, caller);
  };

  public query ({ caller }) func getMySales() : async [OrderTypes.OrderPublic] {
    OrderLib.getSellerOrders(orders, caller);
  };

  public query ({ caller }) func getOrder(orderId : CommonTypes.OrderId) : async ?OrderTypes.OrderPublic {
    OrderLib.getOrder(orders, orderId, caller);
  };

  public query ({ caller }) func getDispute(disputeId : CommonTypes.DisputeId) : async ?OrderTypes.DisputePublic {
    OrderLib.getDispute(disputes, disputeId, caller);
  };

  public query ({ caller }) func listOpenDisputes() : async [OrderTypes.DisputePublic] {
    OrderLib.listOpenDisputes(disputes, caller, users);
  };

  public query ({ caller }) func getMyEarnings() : async Nat {
    OrderLib.getSellerEarnings(orders, caller);
  };
};
