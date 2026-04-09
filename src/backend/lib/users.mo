import CommonTypes "../types/common";
import UserTypes "../types/users";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

module {
  public func toPublic(user : UserTypes.User) : UserTypes.UserPublic {
    {
      id = user.id;
      username = user.username;
      displayName = user.displayName;
      role = user.role;
      sellerStatus = user.sellerStatus;
      createdAt = user.createdAt;
      isActive = user.isActive;
    };
  };

  public func register(
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    caller : CommonTypes.UserId,
    req : UserTypes.RegisterRequest,
  ) : UserTypes.UserPublic {
    if (caller.isAnonymous()) Runtime.trap("Anonymous caller not allowed");
    switch (users.get(caller)) {
      case (?existing) { toPublic(existing) };
      case null {
        let isFirstUser = users.isEmpty();
        let role : CommonTypes.UserRole = if (isFirstUser) #admin else #buyer;
        let now = Time.now();
        let user : UserTypes.User = {
          id = caller;
          var username = req.username;
          var displayName = req.displayName;
          var role = role;
          var sellerStatus = #unverified;
          var createdAt = now;
          var isActive = true;
        };
        users.add(caller, user);
        toPublic(user);
      };
    };
  };

  public func getUser(
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    userId : CommonTypes.UserId,
  ) : ?UserTypes.UserPublic {
    switch (users.get(userId)) {
      case (?u) ?toPublic(u);
      case null null;
    };
  };

  public func getOrCreateUser(
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    caller : CommonTypes.UserId,
  ) : UserTypes.UserPublic {
    switch (users.get(caller)) {
      case (?u) toPublic(u);
      case null {
        let now = Time.now();
        let user : UserTypes.User = {
          id = caller;
          var username = caller.toText();
          var displayName = "User";
          var role = #buyer;
          var sellerStatus = #unverified;
          var createdAt = now;
          var isActive = true;
        };
        users.add(caller, user);
        toPublic(user);
      };
    };
  };

  public func requestSellerVerification(
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    caller : CommonTypes.UserId,
  ) : Bool {
    switch (users.get(caller)) {
      case null Runtime.trap("User not found");
      case (?user) {
        if (user.sellerStatus == #verified) return false;
        user.sellerStatus := #pending;
        true;
      };
    };
  };

  public func approveRejectSeller(
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    caller : CommonTypes.UserId,
    req : UserTypes.SellerApprovalRequest,
  ) : Bool {
    if (not isAdmin(users, caller)) Runtime.trap("Admin only");
    switch (users.get(req.userId)) {
      case null Runtime.trap("Target user not found");
      case (?target) {
        if (req.approve) {
          target.sellerStatus := #verified;
          target.role := #seller;
        } else {
          target.sellerStatus := #rejected;
        };
        true;
      };
    };
  };

  public func listPendingSellers(
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    caller : CommonTypes.UserId,
  ) : [UserTypes.UserPublic] {
    if (not isAdmin(users, caller)) Runtime.trap("Admin only");
    let result = List.empty<UserTypes.UserPublic>();
    for ((_, user) in users.entries()) {
      if (user.sellerStatus == #pending) {
        result.add(toPublic(user));
      };
    };
    result.toArray();
  };

  public func requireRole(
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    caller : CommonTypes.UserId,
    role : CommonTypes.UserRole,
  ) : () {
    switch (users.get(caller)) {
      case null Runtime.trap("User not found");
      case (?user) {
        let ok = switch (role) {
          case (#admin) user.role == #admin;
          case (#seller) user.role == #seller or user.role == #admin;
          case (#buyer) true;
        };
        if (not ok) Runtime.trap("Unauthorized: insufficient role");
      };
    };
  };

  public func isAdmin(
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    caller : CommonTypes.UserId,
  ) : Bool {
    switch (users.get(caller)) {
      case null false;
      case (?user) user.role == #admin;
    };
  };
};
