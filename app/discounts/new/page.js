"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Card,
  Form,
  FormLayout,
  TextField,
  Button,
  InlineError,
  BlockStack,
} from "@shopify/polaris";

export default function NewDiscount() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const shop = searchParams.get("shop");
  const functionId = searchParams.get("functionId");

  const [title, setTitle] = useState("Buy 2 Get 1 Free");
  const [error, setError] = useState(null);

  async function handleSubmit() {
    setError(null);

    const response = await fetch("/api/discounts/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shop, functionId, title }),
    });

    const data = await response.json();

    if (data.errors) {
      setError(data.errors.map((e) => e.message).join(", "));
      return;
    }

    router.push(`/?shop=${shop}`);
  }

  return (
    <div style={{ padding: "2rem" }}>
      <Card title="Create Buy 2 Get 1 Free Discount">
        <Form onSubmit={handleSubmit}>
          <BlockStack gap="400">
            <FormLayout>
              <TextField
                label="Discount title"
                value={title}
                onChange={setTitle}
                autoComplete="off"
              />
            </FormLayout>
            {error && <InlineError message={error} fieldID="discount-error" />}
            <Button submit variant="primary">
              Save discount
            </Button>
          </BlockStack>
        </Form>
      </Card>
    </div>
  );
}