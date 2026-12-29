import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
type SessionState = { accessToken: string | null };
const session = createSlice({
  name: "session",
  initialState: { accessToken: null } as SessionState,
  reducers: {
    setAccessToken: (s, a: PayloadAction<string | null>) => {
      s.accessToken = a.payload;
    },
  },
});
export const { setAccessToken } = session.actions;
export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL ?? "http://localhost:3000/api",
    credentials: "include",
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).session.accessToken;
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (build) => ({
    employees: build.query<any[], void>({ query: () => "/employees" }),
  }),
});
export const store = configureStore({
  reducer: { session: session.reducer, [api.reducerPath]: api.reducer },
  middleware: (gdm) => gdm().concat(api.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
