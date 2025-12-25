import React from "react";
import Home from "./Components/Home/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Fruits from "./Components/Fruits/Fruits";
import Dairy from "./Components/Dairy/Dairy";
import Seafoods from "./Components/Seafoods/Seafoods ";
import Allproducts from "./Components/Allproducts/Allproducts";
import Layout from './Components/Layout/Layout';

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/fruits",
          element: <Fruits />,
        },
        {
          path: "/dairy",
          element: <Dairy />,
        },

        {
          path: "/Seafoods",
          element: <Seafoods />,
        },

        {
          path: "/allproducts",
          element: <Allproducts />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
