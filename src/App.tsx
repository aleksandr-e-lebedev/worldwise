import { createBrowserRouter, RouterProvider } from "react-router";

import { UserProvider } from "./contexts/UserContext";
import { CitiesProvider } from "./contexts/CitiesContext";

import HomePage from "./pages/HomePage";
import Pricing from "./pages/Pricing";
import Product from "./pages/Product";
import Login from "./pages/Login";
import ProtectedRoute from "./pages/ProtectedRoute";
import AppLayout from "./pages/AppLayout";
import PageNotFound from "./pages/PageNotFound";

import CityList from "./components/CityList";
import City from "./components/City";
import CountryList from "./components/CountryList";
import Form from "./components/Form";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/pricing",
    Component: Pricing,
  },
  {
    path: "/product",
    Component: Product,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/app",
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/app/cities",
        Component: CityList,
      },
      {
        path: "/app/cities/:cityId",
        Component: City,
      },
      {
        path: "/app/countries",
        Component: CountryList,
      },
      {
        path: "/app/form",
        Component: Form,
      },
    ],
  },
  {
    path: "/*",
    Component: PageNotFound,
  },
]);

export default function App() {
  return (
    <UserProvider>
      <CitiesProvider>
        <RouterProvider router={router} />
      </CitiesProvider>
    </UserProvider>
  );
}
