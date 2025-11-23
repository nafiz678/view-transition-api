import Link from "next/link";
import { unstable_ViewTransition as ViewTransition } from "react";

export default function Page() {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="p-4 max-w-[960px] m-auto text-center">
        <h1 className="text-5xl py-6 font-semibold">
          <ViewTransition name="main-title">
            <span className="inline-block text-orange-600">
              View Transitions
            </span>
          </ViewTransition>
          <span className="block text-gray-800">
            in Next.js
          </span>
        </h1>

        <p className="text-lg text-gray-600 leading-relaxed max-w-[600px] mx-auto">
          Experience seamless page animations using{" "}
          <ViewTransition name="api-label">
            <span className="inline-block font-bold text-purple-600">
              View Transition API
            </span>
          </ViewTransition>{" "}
          and React 19, bringing native-level smoothness to
          the web.
        </p>

        <p className="mt-4 text-gray-700">
          No frameworks. No hacks. Just{" "}
          <ViewTransition name="native-label">
            <span className="inline-block font-bold text-green-600">
              Native Browser Magic ✨
            </span>
          </ViewTransition>
        </p>

        <div className="flex flex-col justify-center py-10 m-auto gap-4">
          <Link
            href="/blog"
            className="text-xl font-medium underline hover:text-blue-500 transition-colors"
          >
            <ViewTransition name="blog-link">
              <span>Blog Transition Demo</span>
            </ViewTransition>
          </Link>
        </div>

        <p className="text-gray-500 text-sm">
          Click any section and watch the transition ⚡
        </p>
      </div>
    </div>
  );
}
