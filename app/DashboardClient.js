"use client";

import { Card, InlineStack, Text, Button } from "@shopify/polaris";
import Link from "next/link";

export default function DashboardClient({ shop, host }) {
  return (
    <div style={{ padding: "2rem" }}>
      <Card>
        <InlineStack align="space-between">
          <Text as="h1" variant="headingLg">
            Buy2Get1 Dashboard
          </Text>
        </InlineStack>
        <Text as="p">Connected store: <strong>{shop}</strong></Text>

        <div style={{ marginTop: "1.5rem" }}>
          <Link href={`/discounts?shop=${shop}&host=${host}`}>
            <Button variant="primary">+ Create Discount</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}