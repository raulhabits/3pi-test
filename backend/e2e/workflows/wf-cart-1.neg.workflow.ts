/**
 * WF-CART-1 — EXERCISE 1. Everything below is yours to write.
 * Reference: `wf-catalog-1.happy.workflow.ts` + its scenario file.
 */
import { TAGS, title } from "../config/tags";
import { chain } from "../support/chain";
import { serviceIsReady } from "../scenarios/health/ready.scenario";
import { addCartItemSkuNumberNotFound, addCartItemUnauthorized, Cart, CartItem, createCartInstance, createCartInstanceUnauthorized, deleteCartItemFailedByResourceNotFound, deleteCartItemFailedByUnauthorized, getCartNotFound, getCartUnauthorized } from "../scenarios/cart/cartActions.scenario";

const TAGSET = [TAGS.NEGATIVE];

describe(title("WF-CART-1-N", TAGSET, "Error paths on Cart Actions"), () => {
  const { step } = chain();

    it(
      "WF-CART-1-S1 — service is ready",
      step("S1", async () => {
        await serviceIsReady();
      }),
    );

    describe(title("WF-CART-1-N", TAGSET, "Action cannot get performed by unauthorized client"), () => {
      it(
        "WF-CART-1-S2-N1 — Cannot create the cart by non api-key present at http request",
        step("S2", async () => {
          await createCartInstanceUnauthorized();
        }),
      );

      it(
        "WF-CART-1-S2-N1 — Cannot get the cart by non api-key present at http request",
        step("S2", async () => {
          await getCartUnauthorized(`/cart/UNKNOWN_CART_ID`);
        }),
      );

      it(
        "WF-CART-1-S2-N1 — Cannot add cart item by non api-key present at http request",
        step("S2", async () => {
          const cartId = "NON_EXISTING_CART_ID";
          const body : CartItem = {
            skuNumber: "NON_EXISTING_SKU_NUMBER",
            qty: 1,
            unitPrice: 500
          };
          await addCartItemUnauthorized(`/cart/${cartId}/items`, body);
        }),
      );
    
      it(
        "WF-CART-1-S2-N2 — Cannot delete cart item by non api-key present at http request",
        step("S2", async () => {
          const cartId = "NON_EXISTING_CART_ID";
          const skuNumber = "NON_EXISTING_SKU_NUMBER";
          await deleteCartItemFailedByUnauthorized(`/cart/${cartId}/items/${skuNumber}`);
        }),
      );
    });


    describe(title("WF-CART-2-N", TAGSET, "Error paths by not found data"), () => {
        it(
          "WF-CART-1-S2-N1 — Cannot get cart by non existing cart",
          step("S2", async () => {
            const cartId = "NON_EXISTING_CART_ID";
            await getCartNotFound(`/cart/${cartId}`);
          }),
        );

        it(
          "WF-CART-1-S2-N1 — Cannot delete cart item by non existing cart",
          step("S2", async () => {
            const cartId = "NON_EXISTING_CART_ID";
            const skuNumber = "NON_EXISTING_SKU_NUMBER";
            await deleteCartItemFailedByResourceNotFound(`/cart/${cartId}/items/${skuNumber}`);
          }),
        );

        
        let cart : Cart | null = null; 
          
        it(
          "WF-CART-1-S2 — Create the Cart",
          step("S2", async () => {
            cart = await createCartInstance();
          }),
        );

        it(
          "WF-CART-1-S2-N1 — Cannot add cart cart item by non existing sku number",
          step("S2", async () => {
            const cartItem : CartItem = {
              skuNumber: "NON_EXISTING_SKU_NUMBER",
              qty: 1,
              unitPrice: 100
            };
            await addCartItemSkuNumberNotFound(`/cart/${cart?.id}/items`, cartItem);
          }),
        );


    });

});


