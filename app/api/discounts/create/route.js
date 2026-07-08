import { NextResponse } from "next/server";
import { shopifyGraphql } from "../../../../lib/shopifyGraphql";

export async function POST(request) {
  const { shop, functionId, title } = await request.json();

  try {
    const data = await shopifyGraphql(
      shop,
      `#graphql
      mutation CreateDiscount($discount: DiscountAutomaticAppInput!) {
        discountAutomaticAppCreate(automaticAppDiscount: $discount) {
          automaticAppDiscount {
            discountId
          }
          userErrors {
            field
            message
          }
        }
      }`,
      {
        discount: {
          title,
          functionId,
          startsAt: new Date().toISOString(),
        },
      }
    );

    const errors = data.discountAutomaticAppCreate.userErrors;

    if (errors.length > 0) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Discount creation error:", err);
    return NextResponse.json({ error: "Failed to create discount" }, { status: 500 });
  }
}