// Reference answer. O(total hotels) time, O(1) extra space.
export interface Hotel {
  id: number;
  city: string;
  price: number;
}

export interface PageResponse {
  ok: boolean;
  status: number;
  json(): Promise<unknown>;
}

interface PageBody {
  data: Hotel[];
  total_pages: number;
}

function isPageBody(body: unknown): body is PageBody {
  if (typeof body !== "object" || body === null) return false;
  const b = body as Record<string, unknown>;
  return Array.isArray(b.data) && typeof b.total_pages === "number";
}

export async function cheapestHotel(
  city: string,
  fetchPage: (page: number) => Promise<PageResponse>,
): Promise<Hotel | null> {
  let best: Hotel | null = null;
  let totalPages = 1;
  for (let page = 1; page <= totalPages; page++) {
    const res = await fetchPage(page);
    if (!res.ok) throw new Error(`Request for page ${page} failed with status ${res.status}`);
    const body = await res.json();
    if (!isPageBody(body)) throw new Error(`Unexpected response shape on page ${page}`);
    if (page === 1) totalPages = body.total_pages;
    for (const h of body.data) {
      if (h.city !== city) continue;
      if (!best || h.price < best.price || (h.price === best.price && h.id < best.id)) best = h;
    }
  }
  return best;
}
