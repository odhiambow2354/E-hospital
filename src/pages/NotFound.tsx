
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Footer } from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.warn(
      "Coming Soon: User tried to access a page still in development:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-grow flex items-center justify-center bg-gray-100 px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">🚧 Work in Progress</h1>
          <p className="text-xl text-gray-600 mb-2">
            The page <span className="font-mono text-red-500">{location.pathname}</span> is still being built.
          </p>
          <p className="text-md text-gray-500 mb-6">We're working hard to get it ready. Check back soon!</p>
          <a
            href="/"
            className="inline-block bg-blue-600 text-white px-5 py-3 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Back to Home
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
