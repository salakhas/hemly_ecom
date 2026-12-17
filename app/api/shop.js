
export async function shopFetch(query, variables = {}) {
    const res = await fetch("https://mock.shop/api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 3600 },
    });
    const { data } = await res.json();
    return data;
  }

  