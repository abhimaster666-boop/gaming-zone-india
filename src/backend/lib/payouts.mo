import CommonTypes "../types/common";
import UserTypes "../types/users";
import OrderTypes "../types/orders";
import PayoutTypes "../types/payouts";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

module {
  public func toPublic(payout : PayoutTypes.Payout) : PayoutTypes.PayoutPublic {
    {
      id = payout.id;
      sellerId = payout.sellerId;
      amount = payout.amount;
      status = payout.status;
      requestedAt = payout.requestedAt;
      resolvedAt = payout.resolvedAt;
      notes = payout.notes;
    };
  };

  // Calculate total available earnings minus already-approved payouts
  public func getAvailableBalance(
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    payouts : Map.Map<PayoutTypes.PayoutId, PayoutTypes.Payout>,
    sellerId : CommonTypes.UserId,
  ) : Nat {
    var earned : Nat = 0;
    for ((_, order) in orders.entries()) {
      if (Principal.equal(order.sellerId, sellerId)) {
        if (order.status == #confirmed or order.status == #released) {
          earned += order.price;
        };
      };
    };
    var alreadyPaid : Nat = 0;
    for ((_, payout) in payouts.entries()) {
      if (Principal.equal(payout.sellerId, sellerId) and payout.status == #approved) {
        alreadyPaid += payout.amount;
      };
    };
    if (earned > alreadyPaid) earned - alreadyPaid else 0;
  };

  public func requestPayout(
    payouts : Map.Map<PayoutTypes.PayoutId, PayoutTypes.Payout>,
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    nextId : { var count : Nat },
    caller : CommonTypes.UserId,
    req : PayoutTypes.PayoutRequest,
  ) : PayoutTypes.PayoutPublic {
    // Must be a seller
    switch (users.get(caller)) {
      case null Runtime.trap("User not found");
      case (?u) {
        if (u.role != #seller and u.role != #admin) Runtime.trap("Only sellers can request payouts");
      };
    };
    if (req.amount == 0) Runtime.trap("Amount must be greater than 0");
    let available = getAvailableBalance(orders, payouts, caller);
    if (req.amount > available) Runtime.trap("Insufficient balance");
    let id = nextId.count;
    nextId.count += 1;
    let payout : PayoutTypes.Payout = {
      id;
      sellerId = caller;
      var amount = req.amount;
      var status = #pending;
      var requestedAt = Time.now();
      var resolvedAt = null;
      var notes = null;
    };
    payouts.add(id, payout);
    toPublic(payout);
  };

  public func resolvePayout(
    payouts : Map.Map<PayoutTypes.PayoutId, PayoutTypes.Payout>,
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    caller : CommonTypes.UserId,
    req : PayoutTypes.PayoutResolveRequest,
  ) : ?PayoutTypes.PayoutPublic {
    let isAdmin = switch (users.get(caller)) {
      case null false;
      case (?u) u.role == #admin;
    };
    if (not isAdmin) Runtime.trap("Admin only");
    switch (payouts.get(req.payoutId)) {
      case null null;
      case (?payout) {
        if (payout.status != #pending) Runtime.trap("Payout already resolved");
        payout.status := if (req.approve) #approved else #rejected;
        payout.resolvedAt := ?Time.now();
        payout.notes := req.notes;
        ?toPublic(payout);
      };
    };
  };

  public func getSellerPayouts(
    payouts : Map.Map<PayoutTypes.PayoutId, PayoutTypes.Payout>,
    sellerId : CommonTypes.UserId,
  ) : [PayoutTypes.PayoutPublic] {
    let result = List.empty<PayoutTypes.PayoutPublic>();
    for ((_, payout) in payouts.entries()) {
      if (Principal.equal(payout.sellerId, sellerId)) {
        result.add(toPublic(payout));
      };
    };
    result.toArray();
  };

  public func listPendingPayouts(
    payouts : Map.Map<PayoutTypes.PayoutId, PayoutTypes.Payout>,
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    caller : CommonTypes.UserId,
  ) : [PayoutTypes.PayoutPublic] {
    let isAdmin = switch (users.get(caller)) {
      case null false;
      case (?u) u.role == #admin;
    };
    if (not isAdmin) Runtime.trap("Admin only");
    let result = List.empty<PayoutTypes.PayoutPublic>();
    for ((_, payout) in payouts.entries()) {
      if (payout.status == #pending) {
        result.add(toPublic(payout));
      };
    };
    result.toArray();
  };
};
