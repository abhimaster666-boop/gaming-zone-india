import CommonTypes "types/common";
import UserTypes "types/users";
import ListingTypes "types/listings";
import OrderTypes "types/orders";
import ReviewTypes "types/reviews";
import PayoutTypes "types/payouts";
import UsersApi "mixins/users-api";
import ListingsApi "mixins/listings-api";
import OrdersApi "mixins/orders-api";
import ReviewsApi "mixins/reviews-api";
import PayoutsApi "mixins/payouts-api";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

actor {
  // --- Shared state ---
  let users = Map.empty<CommonTypes.UserId, UserTypes.User>();
  let listings = Map.empty<CommonTypes.ListingId, ListingTypes.Listing>();
  let orders = Map.empty<CommonTypes.OrderId, OrderTypes.Order>();
  let disputes = Map.empty<CommonTypes.DisputeId, OrderTypes.Dispute>();
  let reviews = Map.empty<CommonTypes.ReviewId, ReviewTypes.Review>();
  let payouts = Map.empty<PayoutTypes.PayoutId, PayoutTypes.Payout>();

  let nextListingId = { var count : Nat = 0 };
  let nextOrderId = { var count : Nat = 0 };
  let nextDisputeId = { var count : Nat = 0 };
  let nextReviewId = { var count : Nat = 0 };
  let nextPayoutId = { var count : Nat = 0 };

  // --- Seed sample listings on first deploy ---
  let demoSeller = Principal.fromText("2vxsx-fae");
  let seedNow = Time.now();
  let emptyImageUrls : [Text] = [];

  func seedListing(id : Nat, game : Text, rank : Text, tier : Text, price : Nat, desc : Text) : ListingTypes.Listing {
    {
      id;
      sellerId = demoSeller;
      var gameTitle = game;
      var rank = rank;
      var tier = tier;
      var price = price;
      var description = desc;
      var imageUrls = emptyImageUrls;
      var status = #active;
      var createdAt = seedNow;
      var updatedAt = seedNow;
    };
  };

  // Populate seed listings (8 entries across Valorant, BGMI, Free Fire, LoL, PUBG)
  do {
    let seeds : [(Nat, Text, Text, Text, Nat, Text)] = [
      (0, "Valorant", "Immortal 2", "Immortal", 4500, "Valorant Immortal 2 account, 12 agents unlocked, exclusive skins. Account age: 2 years. India server."),
      (1, "BGMI", "Conqueror", "Conqueror", 6000, "BGMI Conqueror tier account. Season 20 push. Rare outfits and gun skins included."),
      (2, "Free Fire", "Heroic", "Heroic", 2000, "Free Fire Heroic account with 50+ rare costumes, diamonds balance, 3-year-old account."),
      (3, "League of Legends", "Platinum I", "Platinum", 3500, "LoL Wild Rift India Platinum I rank. 80+ champions, 20+ skins. Clean history, no bans."),
      (4, "PUBG PC", "Diamond", "Diamond", 5500, "PUBG PC Diamond rank. 1200+ hours, rare PUBG ID, Anniversary outfit. Region: Asia."),
      (5, "Valorant", "Radiant", "Radiant", 12000, "Top-tier Radiant Valorant account. All agents, Prime Collection, Reaver Vandal. Serious buyers only."),
      (6, "BGMI", "Ace Master", "Ace", 3200, "BGMI Ace Master account. M416 Glacier skin, Classic Crate outfits. Level 65, KD 4.2."),
      (7, "Free Fire", "Grandmaster", "Grandmaster", 4800, "Free Fire Grandmaster account. Elite Pass bundles, Cobalt Sentry pet, 5000+ gold coins."),
    ];
    for ((id, game, rank, tier, price, desc) in seeds.vals()) {
      listings.add(id, seedListing(id, game, rank, tier, price, desc));
      nextListingId.count := id + 1;
    };
  };

  // --- Mixins ---
  include UsersApi(users);
  include ListingsApi(listings, users, nextListingId);
  include OrdersApi(orders, disputes, listings, users, nextOrderId, nextDisputeId);
  include ReviewsApi(reviews, orders, nextReviewId);
  include PayoutsApi(payouts, orders, users, nextPayoutId);
};
