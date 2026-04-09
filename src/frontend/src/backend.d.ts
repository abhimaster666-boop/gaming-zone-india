import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface UserPublic {
    id: UserId;
    username: string;
    displayName: string;
    createdAt: Timestamp;
    role: UserRole;
    isActive: boolean;
    sellerStatus: SellerStatus;
}
export interface PayoutResolveRequest {
    approve: boolean;
    payoutId: PayoutId;
    notes?: string;
}
export interface DisputePublic {
    id: DisputeId;
    status: DisputeStatus;
    createdAt: Timestamp;
    resolution?: string;
    orderId: OrderId;
    raisedBy: UserId;
    resolvedAt?: Timestamp;
    reason: string;
}
export interface OrderPublic {
    id: OrderId;
    status: OrderStatus;
    listingId: ListingId;
    createdAt: Timestamp;
    confirmedAt?: Timestamp;
    buyerId: UserId;
    disputeDeadline: Timestamp;
    sellerId: UserId;
    price: bigint;
    disputeId?: DisputeId;
}
export interface CreateReviewRequest {
    orderId: OrderId;
    comment: string;
    rating: bigint;
}
export interface UpdateListingRequest {
    id: ListingId;
    imageUrls?: Array<string>;
    gameTitle?: string;
    rank?: string;
    tier?: string;
    description?: string;
    price?: bigint;
}
export interface ListingPublic {
    id: ListingId;
    status: ListingStatus;
    imageUrls: Array<string>;
    gameTitle: string;
    createdAt: Timestamp;
    rank: string;
    tier: string;
    description: string;
    updatedAt: Timestamp;
    sellerId: UserId;
    price: bigint;
}
export type ListingId = bigint;
export type PayoutId = bigint;
export interface RegisterRequest {
    username: string;
    displayName: string;
}
export interface PayoutRequest {
    amount: bigint;
}
export type ReviewId = bigint;
export interface ResolveDisputeRequest {
    resolution: string;
    favorBuyer: boolean;
    disputeId: DisputeId;
}
export interface CreateListingRequest {
    imageUrls: Array<string>;
    gameTitle: string;
    rank: string;
    tier: string;
    description: string;
    price: bigint;
}
export type DisputeId = bigint;
export interface SellerRatingSummary {
    averageRating: number;
    sellerId: UserId;
    totalReviews: bigint;
}
export interface ReviewPublic {
    id: ReviewId;
    createdAt: Timestamp;
    reviewerId: UserId;
    orderId: OrderId;
    comment: string;
    sellerId: UserId;
    rating: bigint;
}
export interface PayoutPublic {
    id: PayoutId;
    status: PayoutStatus;
    notes?: string;
    sellerId: UserId;
    amount: bigint;
    requestedAt: Timestamp;
    resolvedAt?: Timestamp;
}
export type UserId = Principal;
export interface ListingFilter {
    status?: ListingStatus;
    gameTitle?: string;
    rank?: string;
    tier?: string;
    maxPrice?: bigint;
    minPrice?: bigint;
}
export interface SellerApprovalRequest {
    userId: UserId;
    approve: boolean;
    reason?: string;
}
export interface CreateOrderRequest {
    listingId: ListingId;
}
export type OrderId = bigint;
export enum DisputeStatus {
    resolved = "resolved",
    open = "open",
    closedSeller = "closedSeller",
    closedBuyer = "closedBuyer"
}
export enum ListingStatus {
    active = "active",
    pending = "pending",
    sold = "sold",
    removed = "removed"
}
export enum OrderStatus {
    disputed = "disputed",
    refunded = "refunded",
    released = "released",
    escrowed = "escrowed",
    confirmed = "confirmed"
}
export enum PayoutStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum SellerStatus {
    verified = "verified",
    pending = "pending",
    unverified = "unverified",
    rejected = "rejected"
}
export enum UserRole {
    admin = "admin",
    seller = "seller",
    buyer = "buyer"
}
export interface backendInterface {
    approveRejectSeller(req: SellerApprovalRequest): Promise<boolean>;
    confirmDelivery(orderId: OrderId): Promise<OrderPublic | null>;
    createListing(req: CreateListingRequest): Promise<ListingPublic>;
    createReview(req: CreateReviewRequest): Promise<ReviewPublic | null>;
    getDispute(disputeId: DisputeId): Promise<DisputePublic | null>;
    getListing(listingId: ListingId): Promise<ListingPublic | null>;
    getListings(filter: ListingFilter): Promise<Array<ListingPublic>>;
    getMyAvailableBalance(): Promise<bigint>;
    getMyEarnings(): Promise<bigint>;
    getMyListings(): Promise<Array<ListingPublic>>;
    getMyPayouts(): Promise<Array<PayoutPublic>>;
    getMyProfile(): Promise<UserPublic | null>;
    getMyPurchases(): Promise<Array<OrderPublic>>;
    getMySales(): Promise<Array<OrderPublic>>;
    getOrder(orderId: OrderId): Promise<OrderPublic | null>;
    getSellerListings(sellerId: UserId): Promise<Array<ListingPublic>>;
    getSellerRatingSummary(sellerId: UserId): Promise<SellerRatingSummary>;
    getSellerReviews(sellerId: UserId): Promise<Array<ReviewPublic>>;
    getUserProfile(userId: UserId): Promise<UserPublic | null>;
    listOpenDisputes(): Promise<Array<DisputePublic>>;
    listPendingPayouts(): Promise<Array<PayoutPublic>>;
    listPendingSellers(): Promise<Array<UserPublic>>;
    purchaseListing(req: CreateOrderRequest): Promise<OrderPublic>;
    raiseDispute(orderId: OrderId, reason: string): Promise<DisputePublic | null>;
    register(req: RegisterRequest): Promise<UserPublic>;
    removeListing(listingId: ListingId): Promise<boolean>;
    requestPayout(req: PayoutRequest): Promise<PayoutPublic>;
    requestSellerVerification(): Promise<boolean>;
    resolveDispute(req: ResolveDisputeRequest): Promise<DisputePublic | null>;
    resolvePayout(req: PayoutResolveRequest): Promise<PayoutPublic | null>;
    updateListing(req: UpdateListingRequest): Promise<ListingPublic | null>;
}
