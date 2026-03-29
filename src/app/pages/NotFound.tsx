import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="text-8xl mb-4">🐾</div>
        <h1 className="text-6xl mb-4 text-gray-800">404</h1>
        <h2 className="text-3xl mb-4 text-gray-700">Page Not Found</h2>
        <p className="text-xl text-gray-600 mb-8">
          Oops! Looks like this page wandered off. Let's get you back home.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            to="/"
            className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Home className="w-5 h-5" />
            Go to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors border-2 border-blue-600 flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
