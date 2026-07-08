
import "./globals.css";
import "@shopify/polaris/build/esm/styles.css";
import enTranslations from "@shopify/polaris/locales/en.json";
import Providers  from "./providers";

export const metadata = {
  title: "Buy2Get1 App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="shopify-api-key" content={process.env.NEXT_PUBLIC_SHOPIFY_API_KEY} />
        <script src="https://cdn.shopify.com/shopifycloud/app-bridge.js"></script>
        <link
          rel="stylesheet"
          href="https://cdn.shopify.com/static/fonts/inter/v4/styles.css"
        />
      </head>
      <body>
        <Providers i18n={enTranslations}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
