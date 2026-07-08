import { shopifyGraphql } from "../../lib/shopifyGraphql";
import DiscountsClient from "./DiscountsClient";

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

  return <DiscountsClient shop={shop} functions={functions} />;
}