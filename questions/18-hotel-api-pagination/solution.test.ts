import { test } from "node:test";
import assert from "node:assert/strict";

// Tests import your solution.ts. `npm run check` points them at answers/ instead.
const mod: typeof import("./solution.ts") = await import(
  process.env.ANSWERS ? "../../answers/18-hotel-api-pagination.ts" : "./solution.ts"
);
const { cheapestHotel } = mod;

const pages = (bodies: unknown[], status: Record<number, number> = {}) => {
  const calls: number[] = [];
  const fetchPage = async (page: number) => {
    calls.push(page);
    const code = status[page] ?? 200;
    return { ok: code < 400, status: code, json: async () => bodies[page - 1] };
  };
  return { fetchPage, calls };
};
test("finds the cheapest across pages", async () => {
  const { fetchPage, calls } = pages([
    { data: [{ id: 1, city: "Delhi", price: 5000 }, { id: 2, city: "Pune", price: 100 }], total_pages: 3 },
    { data: [], total_pages: 3 },
    { data: [{ id: 7, city: "Delhi", price: 3000 }], total_pages: 3 },
  ]);
  assert.deepEqual(await cheapestHotel("Delhi", fetchPage), { id: 7, city: "Delhi", price: 3000 });
  assert.deepEqual(calls, [1, 2, 3]);
});
test("ties go to the smaller id", async () => {
  const { fetchPage } = pages([
    { data: [{ id: 9, city: "Goa", price: 2000 }], total_pages: 2 },
    { data: [{ id: 4, city: "Goa", price: 2000 }], total_pages: 2 },
  ]);
  assert.deepEqual(await cheapestHotel("Goa", fetchPage), { id: 4, city: "Goa", price: 2000 });
});
test("no match returns null", async () => {
  const { fetchPage } = pages([{ data: [{ id: 1, city: "Pune", price: 10 }], total_pages: 1 }]);
  assert.equal(await cheapestHotel("Delhi", fetchPage), null);
});
test("HTTP error throws with the status", async () => {
  const { fetchPage } = pages([{ data: [], total_pages: 2 }, {}], { 2: 500 });
  await assert.rejects(cheapestHotel("Delhi", fetchPage), /500/);
});
test("bad shape throws", async () => {
  const { fetchPage } = pages([{ items: [] }]);
  await assert.rejects(cheapestHotel("Delhi", fetchPage));
});
