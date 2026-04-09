import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  CreateListingRequest,
  CreateOrderRequest,
  CreateReviewRequest,
  ListingFilter,
  ListingPublic,
  OrderPublic,
  RegisterRequest,
  ReviewPublic,
  SellerRatingSummary,
  UserPublic,
} from "../backend";
import type { UserId } from "../backend";
import { useBackend } from "./useBackend";

export function useListings(filter: ListingFilter = {}) {
  const { actor, isFetching } = useBackend();
  return useQuery<ListingPublic[]>({
    queryKey: ["listings", filter],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getListings(filter);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListing(id: bigint | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<ListingPublic | null>({
    queryKey: ["listing", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getListing(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useSellerListings(sellerId?: UserId) {
  const { actor, isFetching } = useBackend();
  return useQuery<ListingPublic[]>({
    queryKey: ["sellerListings", sellerId?.toText()],
    queryFn: async () => {
      if (!actor || !sellerId) return [];
      return actor.getSellerListings(sellerId);
    },
    enabled: !!actor && !isFetching && !!sellerId,
  });
}

export function useMyListings() {
  const { actor, isFetching } = useBackend();
  return useQuery<ListingPublic[]>({
    queryKey: ["myListings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyListings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProfile() {
  const { actor, isFetching } = useBackend();
  return useQuery<UserPublic | null>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBuyerOrders() {
  const { actor, isFetching } = useBackend();
  return useQuery<OrderPublic[]>({
    queryKey: ["buyerOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPurchases();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSellerOrders() {
  const { actor, isFetching } = useBackend();
  return useQuery<OrderPublic[]>({
    queryKey: ["sellerOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMySales();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyEarnings() {
  const { actor, isFetching } = useBackend();
  return useQuery<bigint>({
    queryKey: ["myEarnings"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getMyEarnings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePendingSellers() {
  const { actor, isFetching } = useBackend();
  return useQuery<UserPublic[]>({
    queryKey: ["pendingSellers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPendingSellers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRegister() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: RegisterRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.register(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}

export function useCreateListing() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateListingRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.createListing(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["listings"] });
      qc.invalidateQueries({ queryKey: ["myListings"] });
    },
  });
}

export function usePurchaseListing() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateOrderRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.purchaseListing(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["buyerOrders"] });
      qc.invalidateQueries({ queryKey: ["listings"] });
    },
  });
}

export function useRemoveListing() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (listingId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.removeListing(listingId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["listings"] });
      qc.invalidateQueries({ queryKey: ["myListings"] });
    },
  });
}

export function useConfirmDelivery() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (orderId: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.confirmDelivery(orderId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["buyerOrders"] }),
  });
}

export function useCreateReview() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateReviewRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.createReview(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["buyerOrders"] }),
  });
}

export function useSellerReviews(sellerId?: UserId) {
  const { actor, isFetching } = useBackend();
  return useQuery<ReviewPublic[]>({
    queryKey: ["sellerReviews", sellerId?.toText()],
    queryFn: async () => {
      if (!actor || !sellerId) return [];
      return actor.getSellerReviews(sellerId);
    },
    enabled: !!actor && !isFetching && !!sellerId,
  });
}

export function useSellerRatingSummary(sellerId?: UserId) {
  const { actor, isFetching } = useBackend();
  return useQuery<SellerRatingSummary | null>({
    queryKey: ["sellerRatingSummary", sellerId?.toText()],
    queryFn: async () => {
      if (!actor || !sellerId) return null;
      return actor.getSellerRatingSummary(sellerId);
    },
    enabled: !!actor && !isFetching && !!sellerId,
  });
}

export function useUserProfile(userId?: UserId) {
  const { actor, isFetching } = useBackend();
  return useQuery<UserPublic | null>({
    queryKey: ["userProfile", userId?.toText()],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getUserProfile(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useRequestSellerVerification() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      return actor.requestSellerVerification();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}
