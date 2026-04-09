import CommonTypes "common";

module {
  public type PayoutId = Nat;

  public type PayoutStatus = {
    #pending;
    #approved;
    #rejected;
  };

  public type Payout = {
    id : PayoutId;
    sellerId : CommonTypes.UserId;
    var amount : Nat;
    var status : PayoutStatus;
    var requestedAt : CommonTypes.Timestamp;
    var resolvedAt : ?CommonTypes.Timestamp;
    var notes : ?Text;
  };

  public type PayoutPublic = {
    id : PayoutId;
    sellerId : CommonTypes.UserId;
    amount : Nat;
    status : PayoutStatus;
    requestedAt : CommonTypes.Timestamp;
    resolvedAt : ?CommonTypes.Timestamp;
    notes : ?Text;
  };

  public type PayoutRequest = {
    amount : Nat;
  };

  public type PayoutResolveRequest = {
    payoutId : PayoutId;
    approve : Bool;
    notes : ?Text;
  };
};
