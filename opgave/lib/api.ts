const API_BASE_URL =
  (process.env.NEXT_PUBLIC_DINMAEGLER_API_URL ||
    "https://dinmaegler.up.railway.app").replace(/\/+$/, "");

export interface ApiImage {
  path: string;
  width: number;
  height: number;
}

export interface HomeSummary {
  id: string;
  slug: string;
  type: string;
  energylabel: string;
  price: number;
  cost: number;
  rooms: string;
  address1: string;
  address2: string;
  postalcode: number;
  city: string;
  createdAt: string;
  thumbnail: ApiImage;
}

export interface HomeAgent {
  name: string;
  slug: string;
  title: string;
  phone: string;
  email: string;
  description: string;
  image: ApiImage;
}

export interface HomeDetails extends Omit<HomeSummary, "thumbnail"> {
  gross: number;
  netto: number;
  payment: number;
  livingspace: number;
  basementsize: number;
  lotsize: number;
  description: string;
  built: number;
  remodel: number;
  lat: number;
  long: number;
  images: ApiImage[];
  floorplan: ApiImage;
  agent: HomeAgent;
}

export interface Agent extends HomeAgent {
  id: string;
  createdAt: string;
}

export interface PaginationOptions {
  limit?: number;
  offset?: number;
}

export interface ApiFetchOptions {
  method?: "GET" | "POST" | "DELETE" | "PUT" | "PATCH";
  query?: Record<string, string | number | undefined>;
  body?: unknown;
  token?: string;
  signal?: AbortSignal;
  allowUnwrappedResponse?: boolean;
}

export interface AuthResponse {
  token?: string;
  accessToken?: string;
  user?: {
    token?: string;
    accessToken?: string;
  };
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function errorMessage(payload: unknown, fallback: string): string {
  if (typeof payload === "string" && payload.length > 0) {
    return payload;
  }

  if (typeof payload === "object" && payload !== null) {
    if ("message" in payload && typeof payload.message === "string") {
      return payload.message;
    }

    if ("error" in payload && typeof payload.error === "string") {
      return payload.error;
    }
  }

  return fallback;
}

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const url = new URL(path.replace(/^\/+/, ""), `${API_BASE_URL}/`);

  for (const [key, value] of Object.entries(options.query ?? {})) {
    if (value !== undefined) {
      url.searchParams.set(key, String(value));
    }
  }

  const headers = new Headers();

  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json");
  }

  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  const response = await fetch(url, {
    method: options.method ?? "GET",
    headers,
    body:
      options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: options.signal,
  });
  const responseText = await response.text();
  let payload: unknown;

  if (responseText) {
    try {
      payload = JSON.parse(responseText);
    } catch {
      throw new ApiError(
        response.ok
          ? "The API returned an invalid JSON response."
          : responseText,
        response.status,
      );
    }
  } else {
    throw new ApiError(
      response.ok
        ? "The API returned an empty response."
        : response.statusText || `Request failed with status ${response.status}.`,
      response.status,
    );
  }

  if (!response.ok) {
    throw new ApiError(
      errorMessage(
        payload,
        response.statusText || `Request failed with status ${response.status}.`,
      ),
      response.status,
    );
  }

  if (typeof payload !== "object" || payload === null) {
    throw new ApiError("The API returned an unexpected response.", response.status);
  }

  if ("data" in payload) {
    return payload.data as T;
  }

  if (options.allowUnwrappedResponse) {
    return payload as T;
  }

  throw new ApiError("The API returned an unexpected response.", response.status);
}

export const api = {
  homes: {
    list: (options: PaginationOptions = {}) =>
      apiFetch<HomeSummary[]>("/homes", {
        query: { limit: options.limit, offset: options.offset },
      }),
    count: () => apiFetch<{ count: number }>("/homes/count"),
    bySlug: (slug: string) =>
      apiFetch<HomeDetails>(`/homes/${encodeURIComponent(slug)}`),
  },
  agents: {
    list: (options: PaginationOptions = {}) =>
      apiFetch<Agent[]>("/agents", {
        query: { limit: options.limit, offset: options.offset },
      }),
    bySlug: (slug: string) =>
      apiFetch<Agent>(`/agents/${encodeURIComponent(slug)}`),
  },
  auth: {
    register: (body: { name: string; email: string; password: string }) =>
      apiFetch<AuthResponse>("/auth/register", {
        method: "POST",
        body,
        allowUnwrappedResponse: true,
      }),
    login: (body: { email: string; password: string }) =>
      apiFetch<AuthResponse>("/auth/login", {
        method: "POST",
        body,
        allowUnwrappedResponse: true,
      }),
    currentUser: <T = unknown>(token: string) =>
      apiFetch<T>("/users/me", { token }),
  },
  favorites: {
    list: <T = unknown[]>(token: string) =>
      apiFetch<T>("/favorites", { token }),
    add: <T = unknown[]>(homeId: string, token: string) =>
      apiFetch<T>(`/favorites/add/${encodeURIComponent(homeId)}`, {
        method: "POST",
        token,
      }),
    remove: <T = unknown[]>(homeId: string, token: string) =>
      apiFetch<T>(`/favorites/remove/${encodeURIComponent(homeId)}`, {
        method: "DELETE",
        token,
      }),
  },
  messages: {
    create: (body: {
      name: string;
      email: string;
      subject: string;
      message: string;
    }) => apiFetch<unknown>("/messages", { method: "POST", body }),
  },
  subscribers: {
    subscribe: (email: string) =>
      apiFetch<unknown>("/subscribers", {
        method: "POST",
        body: { email },
      }),
    unsubscribe: (email: string) =>
      apiFetch<unknown>("/subscribers", {
        method: "DELETE",
        body: { email },
      }),
  },
  imageUrl: (path: string) => {
    if (!path) {
      throw new Error("An image path is required.");
    }

    return `${API_BASE_URL}/file-bucket/${path.replace(/^\/+/, "")}`;
  },
};
