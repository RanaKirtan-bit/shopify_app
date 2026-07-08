"use client";

import { Card, BlockStack, Text, Button } from "@shopify/polaris";
import Link from "next/link";

export default function DiscountsClient({ shop, functions }) {
  return (
    <div style={{ padding: "2rem" }}>
      <Card>
        <BlockStack gap="400">
          <Text as="h1" variant="headingLg">
            Create Discount
          </Text>
          <Text as="p">Available functions in this app:</Text>

          {functions.length === 0 && (
            <Text as="p" tone="subdued">
              No functions found yet — deploy your extension first.
            </Text>
          )}

          {functions.map((fn) => (
            <div key={fn.id} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Text as="span">{fn.title} ({fn.id})</Text>
              <Link href={`/discounts/new?shop=${shop}&functionId=${fn.id}`}>
                <Button>Create this discount</Button>
              </Link>
            </div>
          ))}
        </BlockStack>
      </Card>
    </div>
  );
}