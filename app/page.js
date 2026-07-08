import DashboardClient from "./DashboardClient";

export default async function Dashboard({ searchParams }) {
  const params = await searchParams;
  const shop = params.shop;
  const host = params.host;

  return <DashboardClient shop={shop} host={host} />;
}