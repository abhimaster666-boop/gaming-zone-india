module {
  public type UserId = Principal;
  public type ListingId = Nat;
  public type OrderId = Nat;
  public type ReviewId = Nat;
  public type DisputeId = Nat;
  public type Timestamp = Int;

  public type UserRole = {
    #buyer;
    #seller;
    #admin;
  };

  public type SellerStatus = {
    #unverified;
    #pending;
    #verified;
    #rejected;
  };

  public type ListingStatus = {
    #active;
    #sold;
    #pending;
    #removed;
  };

  public type OrderStatus = {
    #escrowed;
    #confirmed;
    #disputed;
    #refunded;
    #released;
  };

  public type DisputeStatus = {
    #open;
    #resolved;
    #closedBuyer;
    #closedSeller;
  };
};
