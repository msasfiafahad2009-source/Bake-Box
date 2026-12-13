import { products as initialProducts } from "../data/products";
import { timetable as initialTimetable } from "../data/timetable";

const mockCourses = [
  { id: 1, title: "HTML Basics", category: "Web", hours: 6, price: 0 },
  { id: 2, title: "CSS Layouts", category: "Web", hours: 8, price: 1500 },
  { id: 3, title: "JavaScript Starter", category: "Web", hours: 10, price: 2500 },
  { id: 4, title: "Python Fundamentals", category: "Programming", hours: 14, price: 2000 },
  { id: 5, title: "SQL & Data Basics", category: "Data", hours: 12, price: 0 },
  { id: 6, title: "UI Design Principles", category: "Design", hours: 9, price: 1800 },
];

const mockEvents = {
  results: [
    { id: 1, title: "React Workshop", venue: "Lab 3", time: "10:00 AM" },
    { id: 2, title: "Bake Sale Kickoff", venue: "Main Courtyard", time: "1:00 PM" },
    { id: 3, title: "UI/UX Design Talk", venue: "Auditorium", time: "3:30 PM" },
  ],
};

const originalFetch = window.fetch;

window.fetch = async function (input, init) {
  const url = typeof input === "string" ? input : input.url;
  const parsed = new URL(url, window.location.origin);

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

  if (parsed.pathname.endsWith("/timetable")) {
    return new Response(JSON.stringify(initialTimetable), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (parsed.pathname.endsWith("/courses")) {
    const cat = parsed.searchParams.get("category");
    const result = cat
      ? mockCourses.filter((c) => c.category === cat)
      : mockCourses;

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  if (parsed.pathname.endsWith("/events")) {
    return new Response(JSON.stringify(mockEvents), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  return originalFetch(input, init);
};