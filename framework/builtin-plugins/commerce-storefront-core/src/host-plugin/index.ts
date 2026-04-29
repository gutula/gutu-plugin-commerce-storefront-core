/** Host-plugin contribution for commerce-storefront-core.
 *
 *  Consumer storefront sessions, carts, wishlists, checkout-intents, customer order pages.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { commerceStorefrontCoreRoutes } from "./routes/commerce-storefront-core";

export const hostPlugin: HostPlugin = {
  id: "commerce-storefront-core",
  version: "1.0.0",
  manifest: {
    label: "Commerce Storefront",
    description: "Consumer storefront sessions, carts, wishlists, checkout-intents, customer order pages.",
    icon: "ShoppingCart",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core"],
  resources: [
      "storefront.sessions",
      "storefront.carts",
      "storefront.wishlists",
      "storefront.checkout-intents",
      "storefront.customer-order-pages"
  ],
  migrate,
  routes: [
    { mountPath: "/commerce-storefront", router: commerceStorefrontCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";
