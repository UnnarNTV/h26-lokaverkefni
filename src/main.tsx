import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Layout } from "./components/Layout.tsx";
import { Home } from "./pages/Home.tsx";
import { Menu } from "./pages/Menu.tsx";
import { MenuItem } from "./pages/MenuItem.tsx";
import { About } from "./pages/About.tsx";
import { Contact } from "./pages/Contact.tsx";
import { NotFound } from "./pages/NotFound.tsx";
import { ThemeContextProvider } from "./contexts/ThemeContextProvider.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "matsedill", Component: Menu },
      { path: "matsedill/:id", Component: MenuItem },
      { path: "um-okkur", Component: About },
      { path: "hafa-samband", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeContextProvider>
      <RouterProvider router={router} />
    </ThemeContextProvider>
  </StrictMode>,
);
