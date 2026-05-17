// import { useState } from "react";

import "./App.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./ui/AppLayout";
import Profile from "./ui/Profile";
import BookingCalendar from "./ui/BookingCalendar";
import Services from "./ui/Services";
import Home from "./ui/Home";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    path: "/",
    children: [
      {
        element: <Home />,
        path: "/home",
      },
      {
        element: <Services />,
        path: "/services",
      },
      {
        element: <Profile />,
        path: "/profile",
      },
      {
        element: <BookingCalendar />,
        path: "/booking",
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
