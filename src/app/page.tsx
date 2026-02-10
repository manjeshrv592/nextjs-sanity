import Link from "next/link";
import { DUMMY_BLOGS } from "@/data/blogs";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl lg:text-6xl tracking-tight">
            Our Latest <span className="text-blue-600">Insights</span>
          </h1>
          <p className="mt-4 text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Discover the latest trends in technology, design, and development through our expertly crafted blog posts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {DUMMY_BLOGS.map((blog) => (
            <article
              key={blog.id}
              className="group relative bg-white dark:bg-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 dark:border-slate-700 flex flex-col"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white shadow-sm">
                    {blog.category}
                  </span>
                </div>
              </div>

              <div className="p-2 flex-1 flex flex-col">
                <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                  <time dateTime={blog.date}>{blog.date}</time>
                </div>
                <h2 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                  <Link href={`/${blog.slug}`}>{blog.title}</Link>
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-xs line-clamp-3 mb-2">
                  {blog.description}
                </p>
                <div className="mt-auto pt-2 border-t border-slate-100 dark:border-slate-700">
                  <Link
                    href={`/${blog.slug}`}
                    className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    Read More
                    <svg
                      className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
