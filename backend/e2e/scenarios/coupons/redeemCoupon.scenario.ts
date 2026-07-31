import { spec } from "pactum";
import { authHeaders } from "../../support/auth";

export type RedeemCouponRequest = { cartId: string; code: string;};
export type RedeemCouponResponse = {status: number; expectedBody: any};

function redeemCouponTx(data: RedeemCouponRequest | null, headers: Record<string, string>, expectedResponse: RedeemCouponResponse) {
    return spec()
    .post("/coupons/redeem")
    .withBody(data)
    .withHeaders(headers)
    .expectStatus(expectedResponse.status)
    .expectJsonLike(expectedResponse.expectedBody)
    .toss();
}

export async function redeemCouponFailsByUnauthorized(data: RedeemCouponRequest): Promise<void> {
    const expectedResponse : RedeemCouponResponse = {
        status: 401,
        expectedBody: {
            error: "unauthorized"
        }
    };
    redeemCouponTx(data, {}, expectedResponse);
}

export async function redeemCoupon(data: RedeemCouponRequest, expectedResponse: RedeemCouponResponse): Promise<void> {
    redeemCouponTx(data, authHeaders(), expectedResponse);
}