"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function NewDiscount() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const shop = searchParams.get("shop");
  const functionId = searchParams.get("functionId");

  const [title, setTitle] = useState("Buy 2 Get 1 Free");
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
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
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Create Buy 2 Get 1 Free Discount</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Discount title:
            <br />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ padding: "8px", width: "300px", marginTop: "4px" }}
            />
          </label>
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#000",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Save discount
        </button>
      </form>
    </div>
  );
}