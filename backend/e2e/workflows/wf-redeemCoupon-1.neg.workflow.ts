/**
 * WF-CART-1 — EXERCISE 2. Everything below is yours to write.
 * Reference: `wf-catalog-1.happy.workflow.ts` + its scenario file.
 */
import { TAGS, title } from "../config/tags";
import { chain } from "../support/chain";
import { serviceIsReady } from "../scenarios/health/ready.scenario";
import { addCartItem, Cart, CartItem, createCartInstance, deleteCartItem, getCart } from "../scenarios/cart/cartActions.scenario";
import { redeemCoupon, redeemCouponFailsByUnauthorized, RedeemCouponRequest, RedeemCouponResponse } from "../scenarios/coupons/redeemCoupon.scenario";


const TAGSET = [TAGS.NEGATIVE];

describe(title("WF-REDEEM_COUPON-1-H", TAGSET, "Error path Redeem Coupon"), () => {
  const { step } = chain();  
  let cart : Cart | null = null; 
  const skuNumber = "SKU-1001";

  beforeAll(async () => {
        await serviceIsReady();
        cart = await createCartInstance();
        const cartId = cart?.id;
        const cartItem : CartItem = {
          skuNumber,
          qty: 1,
          unitPrice: 1
        };
        await addCartItem(`/cart/${cartId}/items`, cartItem);
  });

  it(
    "WF-REDEEM_COUPON-1-S2 — Coupon redeem - Unauthorized",
    step("S2", async () => {
      const couponCode : string = "SAVE25";
      const request : RedeemCouponRequest = {
        cartId: cart?.id?? "",
        code: couponCode
      };
      await redeemCouponFailsByUnauthorized(request);
    })
  );

  it(
    "WF-REDEEM_COUPON-1-S2 — Coupon redeem — Cart doesn't exist",
    step("S2", async () => {
      const couponCode : string = "SAVE25";
      const request : RedeemCouponRequest = {
        cartId: "NON_EXISTING_CART_ID",
        code: couponCode
      };
      const expectedResponse : RedeemCouponResponse = {
        status: 404,
        expectedBody: { error: "not_found", message: "Unknown cart" }
      };
      await redeemCoupon(request, expectedResponse);
    })
  );

  it(
    "WF-REDEEM_COUPON-1-S2 — Coupon redeem — Coupon doesn't exist",
    step("S2", async () => {
      const couponCode : string = "UNKNOWN_COUPON";
      const request : RedeemCouponRequest = {
        cartId: cart?.id?? "",
        code: couponCode
      };
      const expectedResponse : RedeemCouponResponse = {
        status: 404,
        expectedBody: {
          error: "unknown_coupon"
        }
      };
      await redeemCoupon(request, expectedResponse);
    })
  );

  it(
    "WF-REDEEM_COUPON-1-S2 — Coupon redeem — Coupon expired",
    step("S2", async () => {
      const couponCode : string = "EXPIRED5";
      const request : RedeemCouponRequest = {
        cartId: cart?.id?? "",
        code: couponCode
      };
      const expectedResponse : RedeemCouponResponse = {
        status: 409,
        expectedBody: {
          error: "coupon_expired"
        }
      };
      await redeemCoupon(request, expectedResponse);
    })
  );

  it(
    "WF-REDEEM_COUPON-1-S2 — Coupon redeem — Coupon already used",
    step("S2", async () => {
      const couponCode : string = "USEDONCE";
      const request : RedeemCouponRequest = {
        cartId: cart?.id?? "",
        code: couponCode
      };
      const expectedResponse : RedeemCouponResponse = {
        status: 409,
        expectedBody: {
          error: "coupon_already_redeemed"
        }
      };
      await redeemCoupon(request, expectedResponse);
    })
  );

  it(
    "WF-REDEEM_COUPON-1-S2 — Coupon redeem — Coupon cannot be applied by min amount",
    step("S2", async () => {
      const couponCode : string = "SAVE25";
      const request : RedeemCouponRequest = {
        cartId: cart?.id?? "",
        code: couponCode
      };
      const expectedResponse : RedeemCouponResponse = {
        status: 422,
        expectedBody: {
          error: "minimum_not_met"
        }
      };
      await redeemCoupon(request, expectedResponse);
    })
  );

});
