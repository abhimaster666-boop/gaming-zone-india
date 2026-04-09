import CommonTypes "common";

module {
  public type Review = {
    id : CommonTypes.ReviewId;
    orderId : CommonTypes.OrderId;
    reviewerId : CommonTypes.UserId;
    sellerId : CommonTypes.UserId;
    var rating : Nat;
    var comment : Text;
    var createdAt : CommonTypes.Timestamp;
  };

  public type ReviewPublic = {
    id : CommonTypes.ReviewId;
    orderId : CommonTypes.OrderId;
    reviewerId : CommonTypes.UserId;
    sellerId : CommonTypes.UserId;
    rating : Nat;
    comment : Text;
    createdAt : CommonTypes.Timestamp;
  };

  public type CreateReviewRequest = {
    orderId : CommonTypes.OrderId;
    rating : Nat;
    comment : Text;
  };

  public type SellerRatingSummary = {
    sellerId : CommonTypes.UserId;
    averageRating : Float;
    totalReviews : Nat;
  };
};
