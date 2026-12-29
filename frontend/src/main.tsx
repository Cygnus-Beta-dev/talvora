import React from "react";
import { createRoot } from "react-dom/client";
import { Provider, useSelector } from "react-redux";
import { api, RootState, store } from "./store";
import "./styles.css";
function Dashboard() {
  const { data, isLoading } = api.useEmployeesQuery();
  const token = useSelector((s: RootState) => s.session.accessToken);
  return (
    <main>
      <h1>Talvora</h1>
      <p>{token ? "Authenticated company workspace" : "Company workspace"}</p>
      <h2>Employees</h2>
      {isLoading ? (
        <p>Loading…</p>
      ) : (
        <ul>
          {data?.map((e) => (
            <li key={e._id}>
              {e.firstName} {e.lastName} — {e.email}
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <Dashboard />
    </Provider>
  </React.StrictMode>,
);
