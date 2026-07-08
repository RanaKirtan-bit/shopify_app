import { NextResponse } from "next/server";
import { PrismaClient } from "../../../../lib/generated/prisma/client";

const prisma = new PrismaClient();

export async function GET(request) {
  console.log("DATABASE_URL is:", process.env.DATABASE_URL);
  const { searchParams } = new URL(request.url);
  const shop = searchParams.get("shop");
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const host = searchParams.get("host");

  const storedState = request.cookies.get("shopify_oauth_state")?.value;

  if (!state || state !== storedState) {
    return NextResponse.json(
      { error: "State mismatch — possible CSRF attempt" },
      { status: 403 }
    );
  }

  const tokenResponse = await fetch(
    `https://${shop}/admin/oauth/access_token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.SHOPIFY_API_KEY,
        client_secret: process.env.SHOPIFY_API_SECRET,
        code,
      }),
    }
  );

  if (!tokenResponse.ok) {
    const errorText = await tokenResponse.text();
    console.error("Token exchange failed:", errorText);
    return NextResponse.json(
      { error: "Token exchange failed" },
      { status: 500 }
    );
  }

  const tokenData = await tokenResponse.json();
  const { access_token, scope } = tokenData;

  await prisma.session.upsert({
    where: { id: `offline_${shop}` },
    update: {
      accessToken: access_token,
      scope,
    },
    create: {
      id: `offline_${shop}`,
      shop,
      state,
      isOnline: false,
      scope,
      accessToken: access_token,
    },
  });

  const redirectUrl = `${process.env.SHOPIFY_APP_URL}/?shop=${shop}&host=${host}`;
  const response = NextResponse.redirect(redirectUrl);
  response.cookies.delete("shopify_oauth_state");

  return response;
}
