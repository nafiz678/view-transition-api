import { unstable_ViewTransition as ViewTransition } from "react";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { POSTS } from "@/components/constents";

export default function Page() {
  return (
    <ViewTransition>
      {/* Page Title */}
      <div className="relative flex items-center justify-center pt-10 text-3xl font-extrabold">
        <ViewTransition name="main-title">
          <span className="inline-block text-orange-600">
            View Transitions
          </span>
        </ViewTransition>
        <ViewTransition name="native-label">
          <span className="inline-block font-bold text-green-500 text-xs absolute bottom-1 left-[59%] tracking-tighter">
            Native Browser Magic ✨
          </span>
        </ViewTransition>
      </div>
      <ViewTransition name="api-label">
        <span className="inline-block font-bold text-purple-600 pl-28">
          View Transition API
        </span>
      </ViewTransition>

      <div className="container mx-auto px-4 py-8 mt-8 max-w-[1200px]">
        {/* Back Link */}
        <div className="flex justify-between items-center mb-8">
          <Link
            href="/"
            className="text-blue-gray-500 hover:underline"
          >
            ← Back
          </Link>
        </div>

        {/* Section Title */}
        <h1 className="text-4xl font-bold mb-8">
          The latest Next.js news
        </h1>

        {/* Posts Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((item) => (
            <Card
              key={item.slug}
              className="relative border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <CardContent className="relative px-6 py-4 space-y-4">
                {/* Top Row: Date & Authors */}
                <div className="flex justify-between items-start">
                  {/* Date */}
                  <ViewTransition
                    name={`date-${item.slug}`}
                  >
                    <p className="text-gray-600 text-sm">
                      {item.date}
                    </p>
                  </ViewTransition>

                  {/* Authors */}
                  <div className="flex -space-x-2">
                    {item.authors.map((author) => (
                      <ViewTransition
                        key={author.handle}
                        name={`avatar-${item.slug}-${author.handle}`}
                      >
                        <Avatar className="w-7 h-7 border-2 border-white">
                          <img
                            src={author.avatar}
                            alt={author.name}
                            className="w-full h-full object-cover rounded-full"
                          />
                        </Avatar>
                      </ViewTransition>
                    ))}
                  </div>
                </div>

                {/* Title */}
                <ViewTransition name={`title-${item.slug}`}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="inline-block"
                  >
                    <h2 className="text-2xl font-semibold text-gray-800 hover:text-blue-600 transition-colors">
                      {item.title}
                    </h2>
                  </Link>
                </ViewTransition>

                {/* Description */}
                <ViewTransition name={`desc-${item.slug}`}>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {item.description}
                  </p>
                </ViewTransition>

                {/* Thumbnail */}
                {item.image && (
                  <ViewTransition
                    name={`thumb-${item.slug}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                  </ViewTransition>
                )}

                {/* Features */}
                {item.features?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.features.map((feature) => (
                      <Link
                        key={feature.title}
                        href="#"
                        className="text-blue-500 text-sm hover:underline"
                      >
                        {feature.title}
                      </Link>
                    ))}
                  </div>
                )}
              </CardContent>

              {/* Footer */}
              <CardFooter className="px-6 pb-4 pt-2">
                <Link
                  href={`/blog/${item.slug}`}
                  className="w-full"
                >
                  <Button className="w-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer">
                    Read More
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </ViewTransition>
  );
}
