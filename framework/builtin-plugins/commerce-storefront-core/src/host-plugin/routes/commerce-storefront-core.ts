/** commerce-storefront-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const commerceStorefrontCoreRoutes = new Hono();
commerceStorefrontCoreRoutes.use("*", requireAuth);

commerceStorefrontCoreRoutes.get("/", (c) => c.json({
  plugin: "commerce-storefront-core",
  status: "scaffold",
  resources: ["storefront.sessions","storefront.carts","storefront.wishlists","storefront.checkout-intents","storefront.customer-order-pages"],
}));
