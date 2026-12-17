
export const PRODUCT_CARD = `
fragment ProductCard on Product {
  id
  title
  handle
  featuredImage { url altText }
  priceRange { minVariantPrice { amount currencyCode } }
}
`;