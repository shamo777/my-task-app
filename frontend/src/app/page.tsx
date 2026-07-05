async function getHealth() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/health`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch health");
  }

  return res.json();
}

export default async function Home() {
  const data = await getHealth();

  return (
    <main style={{ padding: 24 }}>
      <h1>Task App Frontend</h1>
      <p>API status: {data.status}</p>
    </main>
  );
}
