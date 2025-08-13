import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home/Home";
import About from "./assets/Components/About";
import Contact from "./assets/Components/Contact";
import Product from "./assets/Components/Product";
import HomePage from "./assets/Components/HomePage";
import User from "./assets/Components/User";
import UserDetail from "./assets/Components/UserDetails/UserDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home></Home>,
    children: [
      {
        path: "/",
        element: <HomePage></HomePage>,
      },
      {
        path: "/about",
        element: <About></About>,
      },
      {
        path: "/contact",
        element: <Contact></Contact>
      },
      {
        path: "/product",
        element:<Product></Product>
      },
      {
        path: "/user",
        loader: ()=>fetch("https://jsonplaceholder.typicode.com/users"),
        element:<User></User>
      },
      {
        path: "/userDetails/:userDetails",
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userDetails}`),
        element: <UserDetail></UserDetail>
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
