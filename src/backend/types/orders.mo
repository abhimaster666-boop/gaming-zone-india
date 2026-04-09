import CommonTypes "common";

module {
  public type Order = {
    id : CommonTypes.OrderId;
    listingId : CommonTypes.ListingId;
    buyerId : CommonTypes.UserId;
    sellerId : CommonTypes.UserId;
    var price : Nat;
    var status : CommonTypes.OrderStatus;
    var createdAt : CommonTypes.Timestamp;
    var confirmedAt : ?CommonTypes.Timestamp;
    var disputeDeadline : CommonTypes.Timestamp;
    var disputeId : ?CommonTypes.DisputeId;
  };

  public type OrderPublic = {
    id : CommonTypes.OrderId;
    listingId : CommonTypes.ListingId;
    buyerId : CommonTypes.UserId;
    sellerId : CommonTypes.UserId;
    price : Nat;
    status : CommonTypes.OrderStatus;
    createdAt : CommonTypes.Timestamp;
    confirmedAt : ?CommonTypes.Timestamp;
    disputeDeadline : CommonTypes.Timestamp;
    disputeId : ?CommonTypes.DisputeId;
  };

  public type Dispute = {
    id : CommonTypes.DisputeId;
    orderId : CommonTypes.OrderId;
    raisedBy : CommonTypes.UserId;
    var reason : Text;
    var status : CommonTypes.DisputeStatus;
    var resolution : ?Text;
    var createdAt : CommonTypes.Timestamp;
    var resolvedAt : ?CommonTypes.Timestamp;
  };

  public type DisputePublic = {
    id : CommonTypes.DisputeId;
    orderId : CommonTypes.OrderId;
    raisedBy : CommonTypes.UserId;
    reason : Text;
    status : CommonTypes.DisputeStatus;
    resolution : ?Text;
    createdAt : CommonTypes.Timestamp;
    resolvedAt : ?CommonTypes.Timestamp;
  };

  public type CreateOrderRequest = {
    listingId : CommonTypes.ListingId;
  };

  public type ResolveDisputeRequest = {
    disputeId : CommonTypes.DisputeId;
    resolution : Text;
    favorBuyer : Bool;
  };
};
