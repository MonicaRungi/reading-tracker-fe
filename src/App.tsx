import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { notFoundRoute, routes } from "@/routes";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {routes.map(({ path, Page }) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
        <Route path="*" element={<notFoundRoute.Page />} />
      </Route>
    </Routes>
  );
}
