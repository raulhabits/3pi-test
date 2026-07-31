/**
 * WF-CART-1 — EXERCISE 1. Everything below is yours to write.
 * Reference: `wf-catalog-1.happy.workflow.ts` + its scenario file.
 */
import { TAGS, title } from "../config/tags";
import { chain } from "../support/chain";
import { serviceIsReady } from "../scenarios/health/ready.scenario";
import { addCartItem, Cart, CartItem, createCartInstance, deleteCartItem, getCart } from "../scenarios/cart/cartActions.scenario";


const TAGSET = [TAGS.HAPPY];

describe(title("WF-CART-1-H", TAGSET, "Create Cart / Add Cart Item / Remove Cart Item"), () => {
  const { step } = chain();
    let cart : Cart | null = null; 
    const skuNumber = "SKU-1001";

    it(
      "WF-CART-1-S1 — service is ready",
      step("S1", async () => {
        await serviceIsReady();
      }),
    );
  
    it(
      "WF-CART-1-S2 — Create the Cart",
      step("S2", async () => {
        cart = await createCartInstance();
      }),
    );
  
    it(
      "WF-CART-1-S2 — Get the Cart",
      step("S2", async () => {
        const cartId = cart?.id;
        cart = await getCart(`/cart/${cartId}`);
        expect(cart.items.length).toEqual(0);
      }),
    );
  
    it(
      "WF-CART-1-S2 — Add Cart Item",
      step("S2", async () => {
        const cartId = cart?.id;
        const cartItem : CartItem = {
          skuNumber,
          qty: 1,
          unitPrice: 100
        };
        cart = await addCartItem(`/cart/${cartId}/items`, cartItem);
      }),
    );
  
    it(
      "WF-CART-1-S2 — Assert the cart has already been updated adding new cart item",
      step("S2", async () => {
        const cartId = cart?.id;
        cart = await getCart(`/cart/${cartId}`);
        expect(cart.items.length).toBe(1);
      }),
    );
  
    it(
      "WF-CART-1-S2 — Delete Cart Item",
      step("S2", async () => {
        const cartId = cart?.id;
        await deleteCartItem(`/cart/${cartId}/items/${skuNumber}`);
      }),
    );
  
    it(
      "WF-CART-1-S2 — Assert the cart has already been updated removing cart item",
      step("S2", async () => {
        const cartId = cart?.id;
        cart = await getCart(`/cart/${cartId}`);
        expect(cart.items.length).toBe(0);
      }),
    );


});
