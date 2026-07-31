import { spec } from "pactum";
import { authHeaders } from "../../support/auth";

export type CartItem = { skuNumber: string; qty: number; unitPrice: number };
export type Cart = { id: string; items: CartItem[]; total: number; couponCode: string | null };

function createCartResource(url: string, data: Cart | CartItem | null, headers: Record<string, string>, expectedStatus: number) {
    return spec()
    .post(url)
    .withBody(data)
    .withHeaders(headers)
    .expectStatus(expectedStatus)
    .toss();
}

export async function createCartInstanceUnauthorized(): Promise<void> {
    await createCartResource("/cart", null, {}, 401);
}

export async function createCartInstance(): Promise<Cart> {

    const response = await createCartResource("/cart", null, authHeaders(), 201);
    const data = response.json as Cart;

    expect(data.id).toBeDefined();
    expect(data.total).toEqual(0);
    expect(data.items).toBeDefined();
    expect(data.items.length).toEqual(0);
    expect(data.couponCode).toBeNull();

    return data;
}

function getCartResource(url: string, headers: Record<string, string>, expectedStatus: number) {
    return spec()
    .get(url)
    .withHeaders(headers)
    .expectStatus(expectedStatus)
    .toss();
}

export async function getCartUnauthorized(url : string): Promise<void> {
    await getCartResource(url, {}, 401);
}

export async function getCartNotFound(url : string): Promise<void> {
    await getCartResource(url, authHeaders(), 404);
}

export async function getCart(url : string): Promise<Cart> {

    const response = await getCartResource(url, authHeaders(), 200);
    const data = response.json as Cart;

    expect(data.id).toBeDefined();
    expect(data.items).toBeDefined();

    return data;
}


export async function addCartItemUnauthorized(url : string, cartItem : CartItem): Promise<void> {
    await createCartResource(url, cartItem, {}, 401);
}

export async function addCartItemSkuNumberNotFound(url : string, cartItem : CartItem): Promise<void> {
    await createCartResource(url, cartItem, authHeaders(), 404);
}

export async function addCartItem(url : string, cartItem : CartItem): Promise<Cart> {

    const response = await createCartResource(url, cartItem, authHeaders(), 200);
    const data = response.json as Cart;

    expect(data.id).toBeDefined();
    expect(data.total).toBeGreaterThan(0);
    expect(data.items).toBeDefined();
    expect(data.items.length).toBeGreaterThan(0);

    return data;
}

function deleteResource(url: string, headers: Record<string, string>, expectedStatus: number)  {
    return spec()
    .delete(url)
    .withHeaders(headers)
    .expectStatus(expectedStatus)
    .toss();
}

export async function deleteCartItemFailedByUnauthorized(url: string): Promise<void> {
    await deleteResource(url, {}, 401);
}

export async function deleteCartItemFailedByResourceNotFound(url: string): Promise<void> {
    await deleteResource(url, authHeaders(), 404);
}

export async function deleteCartItem(url: string): Promise<Cart> {
    
    const response = await deleteResource(url, authHeaders(), 200);
    const data = response.json as Cart;

    expect(data.id).toBeDefined();
    expect(data.total).toBeGreaterThanOrEqual(0);
    expect(data.items).toBeDefined();
    expect(data.items.length).toBeGreaterThanOrEqual(0);
    expect(data.couponCode).toBeNull();

    return data;
}

