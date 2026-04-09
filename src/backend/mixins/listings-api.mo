import CommonTypes "../types/common";
import UserTypes "../types/users";
import ListingTypes "../types/listings";
import ListingLib "../lib/listings";
import Map "mo:core/Map";

mixin (
  listings : Map.Map<CommonTypes.ListingId, ListingTypes.Listing>,
  users : Map.Map<CommonTypes.UserId, UserTypes.User>,
  nextListingId : { var count : Nat },
) {

  public shared ({ caller }) func createListing(req : ListingTypes.CreateListingRequest) : async ListingTypes.ListingPublic {
    ListingLib.createListing(listings, users, nextListingId, caller, req);
  };

  public shared ({ caller }) func updateListing(req : ListingTypes.UpdateListingRequest) : async ?ListingTypes.ListingPublic {
    ListingLib.updateListing(listings, caller, req);
  };

  public shared ({ caller }) func removeListing(listingId : CommonTypes.ListingId) : async Bool {
    ListingLib.removeListing(listings, caller, listingId);
  };

  public query func getListing(listingId : CommonTypes.ListingId) : async ?ListingTypes.ListingPublic {
    ListingLib.getListing(listings, listingId);
  };

  public query func getListings(filter : ListingTypes.ListingFilter) : async [ListingTypes.ListingPublic] {
    ListingLib.getListings(listings, filter);
  };

  public query ({ caller }) func getMyListings() : async [ListingTypes.ListingPublic] {
    ListingLib.getSellerListings(listings, caller);
  };

  public query func getSellerListings(sellerId : CommonTypes.UserId) : async [ListingTypes.ListingPublic] {
    ListingLib.getSellerListings(listings, sellerId);
  };
};
