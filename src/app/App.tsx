import { useState, useEffect } from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { LoadingPage } from "./components/LoadingPage";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Show loading page for 2 seconds
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingPage />;
  }

  return <RouterProvider router={router} />;
}
