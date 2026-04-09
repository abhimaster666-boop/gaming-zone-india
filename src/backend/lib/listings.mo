import CommonTypes "../types/common";
import UserTypes "../types/users";
import ListingTypes "../types/listings";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

module {
  public func toPublic(listing : ListingTypes.Listing) : ListingTypes.ListingPublic {
    {
      id = listing.id;
      sellerId = listing.sellerId;
      gameTitle = listing.gameTitle;
      rank = listing.rank;
      tier = listing.tier;
      price = listing.price;
      description = listing.description;
      imageUrls = listing.imageUrls;
      status = listing.status;
      createdAt = listing.createdAt;
      updatedAt = listing.updatedAt;
    };
  };

  public func createListing(
    listings : Map.Map<CommonTypes.ListingId, ListingTypes.Listing>,
    users : Map.Map<CommonTypes.UserId, UserTypes.User>,
    nextId : { var count : Nat },
    caller : CommonTypes.UserId,
    req : ListingTypes.CreateListingRequest,
  ) : ListingTypes.ListingPublic {
    // Require verified seller or admin
    switch (users.get(caller)) {
      case null Runtime.trap("User not found");
      case (?user) {
        let ok = user.role == #seller or user.role == #admin;
        if (not ok) Runtime.trap("Only verified sellers can create listings");
      };
    };
    let id = nextId.count;
    nextId.count += 1;
    let now = Time.now();
    let listing : ListingTypes.Listing = {
      id;
      sellerId = caller;
      var gameTitle = req.gameTitle;
      var rank = req.rank;
      var tier = req.tier;
      var price = req.price;
      var description = req.description;
      var imageUrls = req.imageUrls;
      var status = #active;
      var createdAt = now;
      var updatedAt = now;
    };
    listings.add(id, listing);
    toPublic(listing);
  };

  public func updateListing(
    listings : Map.Map<CommonTypes.ListingId, ListingTypes.Listing>,
    caller : CommonTypes.UserId,
    req : ListingTypes.UpdateListingRequest,
  ) : ?ListingTypes.ListingPublic {
    switch (listings.get(req.id)) {
      case null null;
      case (?listing) {
        if (not Principal.equal(listing.sellerId, caller)) Runtime.trap("Not your listing");
        if (listing.status == #sold or listing.status == #removed) Runtime.trap("Cannot update sold/removed listing");
        switch (req.gameTitle) { case (?v) listing.gameTitle := v; case null {} };
        switch (req.rank) { case (?v) listing.rank := v; case null {} };
        switch (req.tier) { case (?v) listing.tier := v; case null {} };
        switch (req.price) { case (?v) listing.price := v; case null {} };
        switch (req.description) { case (?v) listing.description := v; case null {} };
        switch (req.imageUrls) { case (?v) listing.imageUrls := v; case null {} };
        listing.updatedAt := Time.now();
        ?toPublic(listing);
      };
    };
  };

  public func removeListing(
    listings : Map.Map<CommonTypes.ListingId, ListingTypes.Listing>,
    caller : CommonTypes.UserId,
    listingId : CommonTypes.ListingId,
  ) : Bool {
    switch (listings.get(listingId)) {
      case null false;
      case (?listing) {
        if (not Principal.equal(listing.sellerId, caller)) Runtime.trap("Not your listing");
        listing.status := #removed;
        listing.updatedAt := Time.now();
        true;
      };
    };
  };

  public func getListing(
    listings : Map.Map<CommonTypes.ListingId, ListingTypes.Listing>,
    listingId : CommonTypes.ListingId,
  ) : ?ListingTypes.ListingPublic {
    switch (listings.get(listingId)) {
      case null null;
      case (?l) ?toPublic(l);
    };
  };

  public func getListings(
    listings : Map.Map<CommonTypes.ListingId, ListingTypes.Listing>,
    filter : ListingTypes.ListingFilter,
  ) : [ListingTypes.ListingPublic] {
    let result = List.empty<ListingTypes.ListingPublic>();
    for ((_, listing) in listings.entries()) {
      // Status filter: default to active
      let statusOk = switch (filter.status) {
        case (?s) listing.status == s;
        case null listing.status == #active;
      };
      if (statusOk) {
        let gameTitleOk = switch (filter.gameTitle) {
          case (?gt) listing.gameTitle.toLower().contains(#text (gt.toLower()));
          case null true;
        };
        let minPriceOk = switch (filter.minPrice) {
          case (?mp) listing.price >= mp;
          case null true;
        };
        let maxPriceOk = switch (filter.maxPrice) {
          case (?mp) listing.price <= mp;
          case null true;
        };
        let tierOk = switch (filter.tier) {
          case (?t) listing.tier.toLower() == t.toLower();
          case null true;
        };
        let rankOk = switch (filter.rank) {
          case (?r) listing.rank.toLower().contains(#text (r.toLower()));
          case null true;
        };
        if (gameTitleOk and minPriceOk and maxPriceOk and tierOk and rankOk) {
          result.add(toPublic(listing));
        };
      };
    };
    result.toArray();
  };

  public func getSellerListings(
    listings : Map.Map<CommonTypes.ListingId, ListingTypes.Listing>,
    sellerId : CommonTypes.UserId,
  ) : [ListingTypes.ListingPublic] {
    let result = List.empty<ListingTypes.ListingPublic>();
    for ((_, listing) in listings.entries()) {
      if (Principal.equal(listing.sellerId, sellerId)) {
        result.add(toPublic(listing));
      };
    };
    result.toArray();
  };

  public func markListingSold(
    listings : Map.Map<CommonTypes.ListingId, ListingTypes.Listing>,
    listingId : CommonTypes.ListingId,
  ) : () {
    switch (listings.get(listingId)) {
      case null Runtime.trap("Listing not found");
      case (?listing) {
        listing.status := #sold;
        listing.updatedAt := Time.now();
      };
    };
  };
};
