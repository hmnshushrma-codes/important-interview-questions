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

export async function cheapestHotel(
  city: string,
  fetchPage: (page: number) => Promise<PageResponse>,
): Promise<Hotel | null> {
  // TODO: your solution
  throw new Error("Not implemented");
}
