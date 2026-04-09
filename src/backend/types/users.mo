import CommonTypes "common";

module {
  public type User = {
    id : CommonTypes.UserId;
    var username : Text;
    var displayName : Text;
    var role : CommonTypes.UserRole;
    var sellerStatus : CommonTypes.SellerStatus;
    var createdAt : CommonTypes.Timestamp;
    var isActive : Bool;
  };

  public type UserPublic = {
    id : CommonTypes.UserId;
    username : Text;
    displayName : Text;
    role : CommonTypes.UserRole;
    sellerStatus : CommonTypes.SellerStatus;
    createdAt : CommonTypes.Timestamp;
    isActive : Bool;
  };

  public type RegisterRequest = {
    username : Text;
    displayName : Text;
  };

  public type SellerApprovalRequest = {
    userId : CommonTypes.UserId;
    approve : Bool;
    reason : ?Text;
  };
};
