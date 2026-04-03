export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const DUMMYJSON_API_BASE = "https://dummyjson.com";

type FetchDummyJsonOptions = RequestInit & {
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
};

export async function fetchDummyJson<T>(
  path: string,
  options?: FetchDummyJsonOptions,
) {
  const response = await fetch(`${DUMMYJSON_API_BASE}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new ApiError(
      `DummyJSON request failed for ${path} with status ${response.status}`,
      response.status,
    );
  }

  return (await response.json()) as T;
}
