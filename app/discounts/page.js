import { shopifyGraphql } from "../../lib/shopifyGraphql";
import Link from "next/link";

export default async function DiscountsPage({ searchParams }) {
  const params = await searchParams;
  const shop = params.shop;

  const data = await shopifyGraphql(
    shop,
    `#graphql
    query GetFunctions {
      shopifyFunctions(first: 25) {
        nodes {
          id
          title
          apiType
        }
      }
    }`
  );

  const functions = data.shopifyFunctions.nodes;

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Create Discount</h1>
      <p>Available functions in this app:</p>
      <ul>
        {functions.map((fn) => (
          <li key={fn.id}>
            {fn.title} ({fn.id}){" "}
            <Link href={`/discounts/new?shop=${shop}&functionId=${fn.id}`}>
              Create this discount →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}