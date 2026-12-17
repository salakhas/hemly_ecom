
export async function shopFetch(query, variables = {}) {
    const res = await fetch("https://mock.shop/api", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, variables }),
    });
    if (!res.ok) throw new Error(`Shop API error: ${res.status}`);
  
    const json = await res.json();
    if (json.errors) throw new Error(json.errors.map((e) => e.message).join(", "));
    return json.data;
  }