import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Toaster } from "sonner";
import Layout from "./components/Layout";
import LoadingSpinner from "./components/LoadingSpinner";

const Home = lazy(() => import("./pages/Home"));
const Listings = lazy(() => import("./pages/Listings"));
const ListingDetail = lazy(() => import("./pages/ListingDetail"));
const SellerDashboard = lazy(() => import("./pages/SellerDashboard"));
const BuyerHistory = lazy(() => import("./pages/BuyerHistory"));
const Admin = lazy(() => import("./pages/Admin"));
const Auth = lazy(() => import("./pages/Auth"));
const Checkout = lazy(() => import("./pages/Checkout"));

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster position="top-right" theme="dark" richColors />
    </>
  ),
});

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: () => (
    <Layout>
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center">
            <LoadingSpinner />
          </div>
        }
      >
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  component: Home,
});
const listingsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/listings",
  component: Listings,
});
const listingDetailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/listings/$id",
  component: ListingDetail,
});
const checkoutRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/checkout/$orderId",
  component: Checkout,
});
const sellerDashRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/seller/dashboard",
  component: SellerDashboard,
});
const buyerHistoryRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/buyer/history",
  component: BuyerHistory,
});
const adminRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/admin",
  component: Admin,
});
const authRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/auth",
  component: Auth,
});

const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    homeRoute,
    listingsRoute,
    listingDetailRoute,
    checkoutRoute,
    sellerDashRoute,
    buyerHistoryRoute,
    adminRoute,
    authRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
