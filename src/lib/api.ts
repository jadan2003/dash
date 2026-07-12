const rawApiBaseUrl = process.env.EXPO_PUBLIC_API_URL ?? "http://192.168.100.36:5000";

const normalizedApiBaseUrl = rawApiBaseUrl.endsWith("/")
  ? rawApiBaseUrl.slice(0, -1)
  : rawApiBaseUrl;

export const apiV1BaseUrl = normalizedApiBaseUrl.endsWith("/api/v1")
  ? normalizedApiBaseUrl
  : `${normalizedApiBaseUrl}/api/v1`;

export const authApiBaseUrl = `${apiV1BaseUrl}/auth`;
