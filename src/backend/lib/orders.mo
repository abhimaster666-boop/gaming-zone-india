import CommonTypes "../types/common";
import UserTypes "../types/users";
import ListingTypes "../types/listings";
import OrderTypes "../types/orders";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

module {
  // 14 days in nanoseconds (14 * 24 * 60 * 60 * 1_000_000_000)
  let DISPUTE_WINDOW_NS : Int = 1_209_600_000_000_000;

  public func toPublicOrder(order : OrderTypes.Order) : OrderTypes.OrderPublic {
    {
      id = order.id;
      listingId = order.listingId;
      buyerId = order.buyerId;
      sellerId = order.sellerId;
      price = order.price;
      status = order.status;
      createdAt = order.createdAt;
      confirmedAt = order.confirmedAt;
      disputeDeadline = order.disputeDeadline;
      disputeId = order.disputeId;
    };
  };

  public func toPublicDispute(dispute : OrderTypes.Dispute) : OrderTypes.DisputePublic {
    {
      id = dispute.id;
      orderId = dispute.orderId;
      raisedBy = dispute.raisedBy;
      reason = dispute.reason;
      status = dispute.status;
      resolution = dispute.resolution;
      createdAt = dispute.createdAt;
      resolvedAt = dispute.resolvedAt;
    };
  };

  public func createOrder(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    listings : Map.Map<CommonTypes.ListingId, ListingTypes.Listing>,
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    nextId : { var count : Nat },
    caller : CommonTypes.UserId,
    req : OrderTypes.CreateOrderRequest,
  ) : OrderTypes.OrderPublic {
    if (caller.isAnonymous()) Runtime.trap("Anonymous caller not allowed");
    let listing = switch (listings.get(req.listingId)) {
      case null Runtime.trap("Listing not found");
      case (?l) l;
    };
    if (listing.status != #active) Runtime.trap("Listing is not available");
    if (Principal.equal(listing.sellerId, caller)) Runtime.trap("Cannot buy your own listing");
    let now = Time.now();
    let id = nextId.count;
    nextId.count += 1;
    let order : OrderTypes.Order = {
      id;
      listingId = req.listingId;
      buyerId = caller;
      sellerId = listing.sellerId;
      var price = listing.price;
      var status = #escrowed;
      var createdAt = now;
      var confirmedAt = null;
      var disputeDeadline = now + DISPUTE_WINDOW_NS;
      var disputeId = null;
    };
    orders.add(id, order);
    // Mark listing as pending (in escrow)
    listing.status := #pending;
    listing.updatedAt := now;
    toPublicOrder(order);
  };

  public func confirmOrder(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    caller : CommonTypes.UserId,
    orderId : CommonTypes.OrderId,
  ) : ?OrderTypes.OrderPublic {
    switch (orders.get(orderId)) {
      case null null;
      case (?order) {
        if (not Principal.equal(order.buyerId, caller)) Runtime.trap("Only the buyer can confirm delivery");
        if (order.status != #escrowed) Runtime.trap("Order is not in escrow");
        let now = Time.now();
        order.status := #confirmed;
        order.confirmedAt := ?now;
        ?toPublicOrder(order);
      };
    };
  };

  public func raiseDispute(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    disputes : Map.Map<CommonTypes.DisputeId, OrderTypes.Dispute>,
    nextDisputeId : { var count : Nat },
    caller : CommonTypes.UserId,
    orderId : CommonTypes.OrderId,
    reason : Text,
  ) : ?OrderTypes.DisputePublic {
    switch (orders.get(orderId)) {
      case null null;
      case (?order) {
        if (not Principal.equal(order.buyerId, caller)) Runtime.trap("Only the buyer can raise a dispute");
        if (order.status != #escrowed) Runtime.trap("Can only dispute escrowed orders");
        let now = Time.now();
        if (now > order.disputeDeadline) Runtime.trap("Dispute window has expired");
        let disputeId = nextDisputeId.count;
        nextDisputeId.count += 1;
        let dispute : OrderTypes.Dispute = {
          id = disputeId;
          orderId;
          raisedBy = caller;
          var reason = reason;
          var status = #open;
          var resolution = null;
          var createdAt = now;
          var resolvedAt = null;
        };
        disputes.add(disputeId, dispute);
        order.status := #disputed;
        order.disputeId := ?disputeId;
        ?toPublicDispute(dispute);
      };
    };
  };

  public func resolveDispute(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    disputes : Map.Map<CommonTypes.DisputeId, OrderTypes.Dispute>,
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    caller : CommonTypes.UserId,
    req : OrderTypes.ResolveDisputeRequest,
  ) : ?OrderTypes.DisputePublic {
    // Admin check via users map
    let isAdmin = switch (users.get(caller)) {
      case null false;
      case (?u) u.role == #admin;
    };
    if (not isAdmin) Runtime.trap("Admin only");
    switch (disputes.get(req.disputeId)) {
      case null null;
      case (?dispute) {
        if (dispute.status != #open) Runtime.trap("Dispute already resolved");
        let now = Time.now();
        dispute.resolution := ?req.resolution;
        dispute.resolvedAt := ?now;
        // Update order status based on resolution
        switch (orders.get(dispute.orderId)) {
          case null {};
          case (?order) {
            if (req.favorBuyer) {
              dispute.status := #closedBuyer;
              order.status := #refunded;
            } else {
              dispute.status := #closedSeller;
              order.status := #released;
            };
          };
        };
        ?toPublicDispute(dispute);
      };
    };
  };

  public func getBuyerOrders(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    buyerId : CommonTypes.UserId,
  ) : [OrderTypes.OrderPublic] {
    let result = List.empty<OrderTypes.OrderPublic>();
    for ((_, order) in orders.entries()) {
      if (Principal.equal(order.buyerId, buyerId)) {
        result.add(toPublicOrder(order));
      };
    };
    result.toArray();
  };

  public func getSellerOrders(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    sellerId : CommonTypes.UserId,
  ) : [OrderTypes.OrderPublic] {
    let result = List.empty<OrderTypes.OrderPublic>();
    for ((_, order) in orders.entries()) {
      if (Principal.equal(order.sellerId, sellerId)) {
        result.add(toPublicOrder(order));
      };
    };
    result.toArray();
  };

  public func getOrder(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    orderId : CommonTypes.OrderId,
    caller : CommonTypes.UserId,
  ) : ?OrderTypes.OrderPublic {
    switch (orders.get(orderId)) {
      case null null;
      case (?order) {
        let isBuyer = Principal.equal(order.buyerId, caller);
        let isSeller = Principal.equal(order.sellerId, caller);
        if (not isBuyer and not isSeller) Runtime.trap("Not authorized to view this order");
        ?toPublicOrder(order);
      };
    };
  };

  public func getDispute(
    disputes : Map.Map<CommonTypes.DisputeId, OrderTypes.Dispute>,
    disputeId : CommonTypes.DisputeId,
    caller : CommonTypes.UserId,
  ) : ?OrderTypes.DisputePublic {
    switch (disputes.get(disputeId)) {
      case null null;
      case (?dispute) ?toPublicDispute(dispute);
    };
  };

  public func listOpenDisputes(
    disputes : Map.Map<CommonTypes.DisputeId, OrderTypes.Dispute>,
    caller : CommonTypes.UserId,
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
  ) : [OrderTypes.DisputePublic] {
    let isAdmin = switch (users.get(caller)) {
      case null false;
      case (?u) u.role == #admin;
    };
    if (not isAdmin) Runtime.trap("Admin only");
    let result = List.empty<OrderTypes.DisputePublic>();
    for ((_, dispute) in disputes.entries()) {
      if (dispute.status == #open) {
        result.add(toPublicDispute(dispute));
      };
    };
    result.toArray();
  };

  public func getSellerEarnings(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    sellerId : CommonTypes.UserId,
  ) : Nat {
    var total : Nat = 0;
    for ((_, order) in orders.entries()) {
      if (Principal.equal(order.sellerId, sellerId)) {
        if (order.status == #confirmed or order.status == #released) {
          total += order.price;
        };
      };
    };
    total;
  };
};
