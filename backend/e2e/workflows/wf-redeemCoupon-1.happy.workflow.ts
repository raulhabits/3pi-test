/**
 * WF-CART-1 — EXERCISE 2. Everything below is yours to write.
 * Reference: `wf-catalog-1.happy.workflow.ts` + its scenario file.
 */
import { TAGS, title } from "../config/tags";
import { chain } from "../support/chain";
import { serviceIsReady } from "../scenarios/health/ready.scenario";
import { addCartItem, Cart, CartItem, createCartInstance, deleteCartItem, getCart } from "../scenarios/cart/cartActions.scenario";
import { redeemCoupon, RedeemCouponRequest, RedeemCouponResponse } from "../scenarios/coupons/redeemCoupon.scenario";


const TAGSET = ["@coupon"];

describe(title("WF-REDEEM_COUPON-1-H", TAGSET, "Redeem coupon"), () => {
  const { step } = chain();  
  let cart : Cart | null = null; 
  const skuNumber = "SKU-1001";

  beforeAll(async () => {
        await serviceIsReady();
        cart = await createCartInstance();
        const cartId = cart?.id;
        const cartItem : CartItem = {
          skuNumber,
          qty: 10000,
          unitPrice: 1
        };
        await addCartItem(`/cart/${cartId}/items`, cartItem);
  });

  it(
    "WF-REDEEM_COUPON-1-S2 — Assert the coupon has already been redeemed as expected",
    step("S2", async () => {
      const couponCode : string = "SAVE25";
      const request : RedeemCouponRequest = {
        cartId: cart?.id?? "",
        code: couponCode
      };
      const expectedResponse : RedeemCouponResponse = {
        status: 200,
        expectedBody: {
          cartId: cart?.id?? "",
          code: couponCode
        }
      };
      await redeemCoupon(request, expectedResponse);
    })
  );

});
