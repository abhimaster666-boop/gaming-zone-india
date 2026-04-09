import CommonTypes "../types/common";
import UserTypes "../types/users";
import OrderTypes "../types/orders";
import PayoutTypes "../types/payouts";
import PayoutLib "../lib/payouts";
import Map "mo:core/Map";

mixin (
  payouts : Map.Map<PayoutTypes.PayoutId, PayoutTypes.Payout>,
  orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  users : Map.Map<CommonTypes.UserId, UserTypes.User>,
  nextPayoutId : { var count : Nat },
) {

  public shared ({ caller }) func requestPayout(req : PayoutTypes.PayoutRequest) : async PayoutTypes.PayoutPublic {
    PayoutLib.requestPayout(payouts, orders, users, nextPayoutId, caller, req);
  };

  public shared ({ caller }) func resolvePayout(req : PayoutTypes.PayoutResolveRequest) : async ?PayoutTypes.PayoutPublic {
    PayoutLib.resolvePayout(payouts, users, caller, req);
  };

  public query ({ caller }) func getMyPayouts() : async [PayoutTypes.PayoutPublic] {
    PayoutLib.getSellerPayouts(payouts, caller);
  };

  public query ({ caller }) func listPendingPayouts() : async [PayoutTypes.PayoutPublic] {
    PayoutLib.listPendingPayouts(payouts, users, caller);
  };

  public query ({ caller }) func getMyAvailableBalance() : async Nat {
    PayoutLib.getAvailableBalance(orders, payouts, caller);
  };
};
