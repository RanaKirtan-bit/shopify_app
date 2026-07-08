import { PrismaClient } from "./generated/prisma/client";

const prisma = new PrismaClient();

export async function getSession(shop) {
  const session = await prisma.session.findUnique({
    where: { id: `offline_${shop}` },
  });

  if (!session) {
    throw new Error(`No session found for shop: ${shop}`);
  }

  return session;
}

export async function shopifyGraphql(shop, query, variables = {}) {
  const session = await getSession(shop);

  const response = await fetch(
    `https://${shop}/admin/api/2025-10/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": session.accessToken,
      },
      body: JSON.stringify({ query, variables }),
    }
  );

  const data = await response.json();

  if (data.errors) {
    console.error("GraphQL errors:", data.errors);
    throw new Error("GraphQL request failed");
  }

  return data.data;
}