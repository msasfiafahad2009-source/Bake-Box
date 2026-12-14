import { products as initialProducts } from "../data/products";
import { timetable as initialTimetable } from "../data/timetable";

const originalFetch = window.fetch;

window.fetch = async function (input, init) {
  const url = typeof input === "string" ? input : input.url;
  const parsed = new URL(url, window.location.origin);

  // 1. Single product by ID (/api/products/1)
  const productMatch = parsed.pathname.match(/\/products\/(\d+)$/);
  if (productMatch) {
    const id = Number(productMatch[1]);
    const item = initialProducts.find((p) => p.id === id);

    if (!item) {
      return new Response(JSON.stringify({ message: "Not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify(item), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 2. All products or filtered by search (/api/products?search=...)
  if (parsed.pathname.endsWith("/products")) {
    const search = parsed.searchParams.get("search");
    const result = search
      ? initialProducts.filter((p) =>
          p.name.toLowerCase().includes(search.toLowerCase())
        )
      : initialProducts;

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 3. Baking timetable (/api/timetable)
  if (parsed.pathname.endsWith("/timetable")) {
    return new Response(JSON.stringify(initialTimetable), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  return originalFetch(input, init);
};