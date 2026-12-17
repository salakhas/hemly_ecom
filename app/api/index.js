import { cacheLife } from "next/cache";
import { shopFetch } from "./client";
import { PRODUCT_CARD } from "./queries";

export async function getCollections() {
  "use cache";
  cacheLife("hours");
  const data = await shopFetch(`{
    collections(first: 20) { nodes { id title handle } }
  }`);
  return data.collections.nodes;
}

export async function getCollectionProducts(handle) {
  "use cache";
  cacheLife("hours");
  const data = await shopFetch(
    `${PRODUCT_CARD}
     query ($handle: String!) {
       collection(handle: $handle) {
         title
         products(first: 50) { nodes { ...ProductCard } }
       }
     }`,
    { handle }
  );
  return data.collection; // null if the handle doesn't exist
}

export async function getProducts() {
  "use cache";
  cacheLife("hours");
  const data = await shopFetch(
    `${PRODUCT_CARD}
     query { products(first: 50) { nodes { ...ProductCard } } }`
  );
  return data.products.nodes;
}

export async function getSaleProducts() {
  "use cache";
  cacheLife("hours");
  const data = await shopFetch(
    `${PRODUCT_CARD}
     query {
       products(first: 50) {
         nodes {
           ...ProductCard
           compareAtPriceRange { minVariantPrice { amount } }
         }
       }
     }`
  );

  return data.products.nodes.filter(
    (p) =>
      Number(p.compareAtPriceRange.minVariantPrice.amount) >
      Number(p.priceRange.minVariantPrice.amount)
  );
}
