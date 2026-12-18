
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-black text-white px-6">
      <h1 className="text-9xl font-extrabold tracking-wider text-white">
        404
      </h1>

      <h2 className="text-3xl font-bold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-3 text-center max-w-md">
        Sorry, the page you're looking for doesn't exist
        or has been moved.
      </p>

      <Link
        href="/"
        className="mt-8 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
      >
        Go Back Home
      </Link>
    </div>
  );
}
