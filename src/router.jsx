import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";
import RootLayout from "./Components/RootLayout";

// Lazy loading CORRECT
const Events = lazy(() => import("./Components/Events.jsx"));
const EventDetails = lazy(() => import("./Components/EventDetails.jsx"));
const NotFound = lazy(() => import("./Components/NotFound.jsx"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <h2>Something went wrong</h2>,
    children: [
      {
        index: true,
        element: <Events />,
      },
      {
        path: "event/:name",
        element: <EventDetails />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
