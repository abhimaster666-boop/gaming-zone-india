import CommonTypes "../types/common";
import UserTypes "../types/users";
import UserLib "../lib/users";
import Map "mo:core/Map";

mixin (users : Map.Map<CommonTypes.UserId, UserTypes.User>) {

  public shared ({ caller }) func register(req : UserTypes.RegisterRequest) : async UserTypes.UserPublic {
    UserLib.register(users, caller, req);
  };

  public query ({ caller }) func getMyProfile() : async ?UserTypes.UserPublic {
    UserLib.getUser(users, caller);
  };

  public query func getUserProfile(userId : CommonTypes.UserId) : async ?UserTypes.UserPublic {
    UserLib.getUser(users, userId);
  };

  public shared ({ caller }) func requestSellerVerification() : async Bool {
    UserLib.requestSellerVerification(users, caller);
  };

  public shared ({ caller }) func approveRejectSeller(req : UserTypes.SellerApprovalRequest) : async Bool {
    UserLib.approveRejectSeller(users, caller, req);
  };

  public query ({ caller }) func listPendingSellers() : async [UserTypes.UserPublic] {
    UserLib.listPendingSellers(users, caller);
  };
};
