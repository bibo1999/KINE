import React from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Pages/Home";
import Categories from "./Pages/Categories";
import CategoryDetails from "./Pages/CategoryDetails";
import ProductDetail from "./Pages/ProductDetail";
import Cart from "./Pages/Cart";
import Checkout from "./Pages/Checkout";
import NotFound from "./Pages/NotFound";
import Layout from "./components/Layout/Layout";
import PageWrapper from "./components/Layout/PageWrapper";
import useLenis from "./hooks/useLenis";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <PageWrapper>
            <Home />
          </PageWrapper>
        ),
      },
      {
        path: "shop",
        element: (
          <PageWrapper>
            <Categories />
          </PageWrapper>
        ),
      },
      {
        path: "shop/:categorySlug",
        element: (
          <PageWrapper>
            <CategoryDetails />
          </PageWrapper>
        ),
      },
      {
        path: "product/:productId",
        element: (
          <PageWrapper>
            <ProductDetail />
          </PageWrapper>
        ),
      },
      {
        path: "cart",
        element: (
          <PageWrapper>
            <Cart />
          </PageWrapper>
        ),
      },
      {
        path: "checkout",
        element: (
          <PageWrapper>
            <Checkout />
          </PageWrapper>
        ),
      },
      {
        path: "*",
        element: (
          <PageWrapper>
            <NotFound />
          </PageWrapper>
        ),
      },
    ],
  },
]);

function App() {
  useLenis();

  return <RouterProvider router={router} />; 
}

export default App;