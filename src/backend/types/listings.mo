import CommonTypes "common";

module {
  public type Listing = {
    id : CommonTypes.ListingId;
    sellerId : CommonTypes.UserId;
    var gameTitle : Text;
    var rank : Text;
    var tier : Text;
    var price : Nat;
    var description : Text;
    var imageUrls : [Text];
    var status : CommonTypes.ListingStatus;
    var createdAt : CommonTypes.Timestamp;
    var updatedAt : CommonTypes.Timestamp;
  };

  public type ListingPublic = {
    id : CommonTypes.ListingId;
    sellerId : CommonTypes.UserId;
    gameTitle : Text;
    rank : Text;
    tier : Text;
    price : Nat;
    description : Text;
    imageUrls : [Text];
    status : CommonTypes.ListingStatus;
    createdAt : CommonTypes.Timestamp;
    updatedAt : CommonTypes.Timestamp;
  };

  public type CreateListingRequest = {
    gameTitle : Text;
    rank : Text;
    tier : Text;
    price : Nat;
    description : Text;
    imageUrls : [Text];
  };

  public type UpdateListingRequest = {
    id : CommonTypes.ListingId;
    gameTitle : ?Text;
    rank : ?Text;
    tier : ?Text;
    price : ?Nat;
    description : ?Text;
    imageUrls : ?[Text];
  };

  public type ListingFilter = {
    gameTitle : ?Text;
    minPrice : ?Nat;
    maxPrice : ?Nat;
    tier : ?Text;
    rank : ?Text;
    status : ?CommonTypes.ListingStatus;
  };
};
