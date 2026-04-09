import CommonTypes "../types/common";
import OrderTypes "../types/orders";
import ReviewTypes "../types/reviews";
import ReviewLib "../lib/reviews";
import Map "mo:core/Map";

mixin (
  reviews : Map.Map<CommonTypes.ReviewId, ReviewTypes.Review>,
  orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
  nextReviewId : { var count : Nat },
) {

  public shared ({ caller }) func createReview(req : ReviewTypes.CreateReviewRequest) : async ?ReviewTypes.ReviewPublic {
    ReviewLib.createReview(reviews, orders, nextReviewId, caller, req);
  };

  public query func getSellerReviews(sellerId : CommonTypes.UserId) : async [ReviewTypes.ReviewPublic] {
    ReviewLib.getSellerReviews(reviews, sellerId);
  };

  public query func getSellerRatingSummary(sellerId : CommonTypes.UserId) : async ReviewTypes.SellerRatingSummary {
    ReviewLib.getSellerRatingSummary(reviews, sellerId);
  };
};
