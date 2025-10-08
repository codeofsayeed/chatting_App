import React from "react";
import { createBrowserRouter,RouterProvider } from "react-router";
import rootLayout from "./layout/rootLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import signUp from "./pages/signUp";
import signIn from "./pages/signIn";

const App = () => {
  let chat_Router = createBrowserRouter([
    {
      path: "/",
      Component: rootLayout,
      children: [
        { index: true, Component: Home },
        { path: "about", Component: About },
       
      ],
    },
      {
      path: "/signUp",
      Component: signUp,
    },
    {
      path: "/signIn",
      Component: signIn,
    },
  ]);

  return (
    <RouterProvider router={chat_Router} />
  );
};

export default App;

   