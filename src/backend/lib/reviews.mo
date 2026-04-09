import CommonTypes "../types/common";
import OrderTypes "../types/orders";
import ReviewTypes "../types/reviews";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

module {
  public func toPublic(review : ReviewTypes.Review) : ReviewTypes.ReviewPublic {
    {
      id = review.id;
      orderId = review.orderId;
      reviewerId = review.reviewerId;
      sellerId = review.sellerId;
      rating = review.rating;
      comment = review.comment;
      createdAt = review.createdAt;
    };
  };

  public func createReview(
    reviews : Map.Map<CommonTypes.ReviewId, ReviewTypes.Review>,
    orders : Map.Map<CommonTypes.OrderId, OrderTypes.Order>,
    nextId : { var count : Nat },
    caller : CommonTypes.UserId,
    req : ReviewTypes.CreateReviewRequest,
  ) : ?ReviewTypes.ReviewPublic {
    let order = switch (orders.get(req.orderId)) {
      case null return null;
      case (?o) o;
    };
    if (not Principal.equal(order.buyerId, caller)) Runtime.trap("Only the buyer can leave a review");
    if (order.status != #confirmed) Runtime.trap("Order must be confirmed before reviewing");
    // Check no duplicate review for this order
    for ((_, review) in reviews.entries()) {
      if (review.orderId == req.orderId and Principal.equal(review.reviewerId, caller)) {
        Runtime.trap("Already reviewed this order");
      };
    };
    if (req.rating < 1 or req.rating > 5) Runtime.trap("Rating must be between 1 and 5");
    let id = nextId.count;
    nextId.count += 1;
    let review : ReviewTypes.Review = {
      id;
      orderId = req.orderId;
      reviewerId = caller;
      sellerId = order.sellerId;
      var rating = req.rating;
      var comment = req.comment;
      var createdAt = Time.now();
    };
    reviews.add(id, review);
    ?toPublic(review);
  };

  public func getSellerReviews(
    reviews : Map.Map<CommonTypes.ReviewId, ReviewTypes.Review>,
    sellerId : CommonTypes.UserId,
  ) : [ReviewTypes.ReviewPublic] {
    let result = List.empty<ReviewTypes.ReviewPublic>();
    for ((_, review) in reviews.entries()) {
      if (Principal.equal(review.sellerId, sellerId)) {
        result.add(toPublic(review));
      };
    };
    result.toArray();
  };

  public func getSellerRatingSummary(
    reviews : Map.Map<CommonTypes.ReviewId, ReviewTypes.Review>,
    sellerId : CommonTypes.UserId,
  ) : ReviewTypes.SellerRatingSummary {
    var total : Nat = 0;
    var count : Nat = 0;
    for ((_, review) in reviews.entries()) {
      if (Principal.equal(review.sellerId, sellerId)) {
        total += review.rating;
        count += 1;
      };
    };
    let avg : Float = if (count == 0) 0.0 else (total.toFloat() / count.toFloat());
    {
      sellerId;
      averageRating = avg;
      totalReviews = count;
    };
  };
};
