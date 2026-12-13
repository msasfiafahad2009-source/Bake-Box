// src/practice/practice-api.js
import { products } from "../data/products.js";
import { timetable } from "../data/timetable.js";

const originalFetch = window.fetch;

window.fetch = async function (input, init) {
  const url = typeof input === "string" ? input : input.url;

  if (url.endsWith("/api/products") || url.endsWith("/products")) {
    await new Promise((r) => setTimeout(r, 400));
    return new Response(JSON.stringify(products), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (url.endsWith("/api/timetable") || url.endsWith("/timetable")) {
    await new Promise((r) => setTimeout(r, 400));
    return new Response(JSON.stringify(timetable), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  return originalFetch.apply(this, arguments);
};