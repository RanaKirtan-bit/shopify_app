import Link from "next/link";

export default async function Dashboard({ searchParams }) {
  const params = await searchParams
  const shop =  params.shop;
  const host =  params.host;
  console.log(shop);
  
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Buy2Get1 Dashboard</h1>
      <p>Connected store: <strong>{shop}</strong></p>

      <div style={{ marginTop: "2rem" }}>
        <Link
          href={`/discounts?shop=${shop}&host=${host}`}
          style={{
            display: "inline-block",
            padding: "10px 20px",
            backgroundColor: "#000",
            color: "#fff",
            borderRadius: "6px",
            textDecoration: "none",
          }}
        >
          + Create Discount
        </Link>
      </div>
    </div>
  );
}