import Link from "next/link";
import { notFound } from "next/navigation";
import { DUMMY_BLOGS } from "@/data/blogs";

export async function generateStaticParams() {
    return DUMMY_BLOGS.map((blog) => ({
        slug: blog.slug,
    }));
}


export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const blog = DUMMY_BLOGS.find((b) => b.slug === slug);

    if (!blog) {
        notFound();
    }

    return (
        <article className="min-h-screen bg-white dark:bg-slate-900 pb-20">
            {/* Hero Section */}
            <div className="relative w-full h-[50vh] min-h-[400px]">
                <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

                <div className="absolute inset-0 flex items-end pb-12 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto w-full">
                        <Link
                            href="/"
                            className="inline-flex items-center text-sm font-medium text-slate-300 hover:text-white mb-6 transition-colors"
                        >
                            <svg className="mr-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Home
                        </Link>
                        <div className="flex items-center space-x-2 mb-4">
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white uppercase tracking-wider">
                                {blog.category}
                            </span>
                            <span className="text-slate-300 text-sm">•</span>
                            <time className="text-slate-300 text-sm" dateTime={blog.date}>
                                {blog.date}
                            </time>
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
                            {blog.title}
                        </h1>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Main Content */}
                    <div className="flex-1">
                        <div className="prose prose-lg dark:prose-invert prose-indigo max-w-none">
                            <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8 italic">
                                {blog.description}
                            </p>

                            <div className="whitespace-pre-wrap text-slate-800 dark:text-slate-200 leading-relaxed">
                                {blog.content}
                            </div>
                        </div>

                        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Share this post</h3>
                            <div className="flex gap-4">
                                {['Twitter', 'LinkedIn', 'Facebook'].map((platform) => (
                                    <button
                                        key={platform}
                                        className="px-6 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        {platform}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar / Author */}
                    <div className="lg:w-72">
                        <div className="sticky top-8 bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
                            <div className="flex items-center gap-4 mb-6">
                                <img
                                    src={blog.author.avatar}
                                    alt={blog.author.name}
                                    className="w-12 h-12 rounded-full border-2 border-slate-100 dark:border-slate-700"
                                />
                                <div>
                                    <h4 className="font-semibold text-slate-900 dark:text-white">{blog.author.name}</h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">{blog.author.role}</p>
                                </div>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                                Loves to write about modern web technologies, design systems, and the future of AI in software development.
                            </p>
                            <button className="w-full py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">
                                Follow Author
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}
