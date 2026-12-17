import { shopFetch } from "../api/shop";

export default async function Products() {
  const data = await shopFetch(`{
        collections(first: 10) {
          nodes { id title handle }
        }
      }`);
  console.log(data.collections.nodes);

  async function countProducts() {
    let after = null,
      total = 0,
      more = true;
    while (more) {
      const data = await shopFetch(
        `query ($after: String) {
          products(first: 100, after: $after) {
            pageInfo { hasNextPage endCursor }
            nodes { id }
          }
        }`,
        { after }
      );
      total += data.products.nodes.length;
      more = data.products.pageInfo.hasNextPage;
      after = data.products.pageInfo.endCursor;
    }
    return total;
  }

  const total = await countProducts();
  console.log("total products:", total);
  return (
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {/* {data.products.nodes.map((p) => (
        <div key={p.id}>
          <img
            src={p.featuredImage.url}
            alt={p.featuredImage.altText ?? p.title}
          />
          <h3>{p.title}</h3>
        </div>
      ))} */}
    </div>
  );
}
