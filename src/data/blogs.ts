export interface BlogPost {
    id: number;
    slug: string;
    title: string;
    description: string;
    content: string;
    date: string;
    image: string;
    category: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
}

export const DUMMY_BLOGS: BlogPost[] = [
    {
        id: 1,
        slug: "future-of-web-development-nextjs",
        title: "The Future of Web Development with Next.js",
        description: "Explore the latest features of Next.js 15 and how they are changing the landscape of frontend development.",
        content: "Next.js 15 introduces groundbreaking features that streamline the development process. From enhanced server actions to improved partial prerendering, the framework continues to push the boundaries of what's possible on the web. In this post, we'll dive deep into these features and how you can leverage them in your next project.\n\n### Why Next.js 15 Matters\n\nThe web is evolving, and so are user expectations. Next.js 15 addresses these by focusing on performance and developer experience. The new caching strategies ensure that your applications are faster than ever, while the simplified API for server-side logic makes development a breeze.",
        date: "Feb 10, 2026",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1000&auto=format&fit=crop",
        category: "Development",
        author: {
            name: "Alex Rivera",
            role: "Senior Frontend Engineer",
            avatar: "https://i.pravatar.cc/150?u=alex",
        },
    },
    {
        id: 2,
        slug: "mastering-tailwind-css-modern-ui",
        title: "Mastering Tailwind CSS for Modern UI",
        description: "Learn how to build stunning, responsive interfaces faster than ever with the power of utility-first CSS.",
        content: "Tailwind CSS has revolutionized the way we style web applications. By providing a set of low-level utility classes, it allows developers to build custom designs without ever leaving their HTML. This post explores advanced techniques for using Tailwind, including custom configurations and building complex layouts.\n\n### The Utility-First Advantage\n\nTraditional CSS often leads to bloated stylesheets and naming conflicts. Tailwind eliminates these issues by encouraging a utility-first approach. Learn how to maintain a clean codebase while achieving pixel-perfect designs.",
        date: "Feb 08, 2026",
        image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1000&auto=format&fit=crop",
        category: "Design",
        author: {
            name: "Sarah Chen",
            role: "UI/UX Designer",
            avatar: "https://i.pravatar.cc/150?u=sarah",
        },
    },
    {
        id: 3,
        slug: "building-scalable-cms-sanity",
        title: "Building Scalable CMS with Sanity",
        description: "A deep dive into Sanity.io and why it's the perfect choice for content-driven applications.",
        content: "Sanity.io is more than just a headless CMS; it's a platform for structured content. With its powerful Real-time Content Lake and customizable Studio, it empowers teams to collaborate effectively and deliver content across any channel. We'll show you how to set up Sanity with Next.js for a seamless content management experience.\n\n### Structured Content is Key\n\nIn the modern web, content needs to be decoupled from presentation. Sanity's approach to structured content allows you to use the same data for your website, mobile app, and even voice assistants.",
        date: "Feb 05, 2026",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
        category: "Architecture",
        author: {
            name: "Michael Ross",
            role: "Fullstack Developer",
            avatar: "https://i.pravatar.cc/150?u=michael",
        },
    },
    {
        id: 4,
        slug: "rise-of-agentic-ai-coding",
        title: "The Rise of Agentic AI in Coding",
        description: "How AI agents are transforming the way developers write, test, and deploy code in 2026.",
        content: "The year 2026 marks a significant era in software development. AI agents are no longer just completion tools; they are active partners in the coding process. From identifying complex bugs to suggesting architectural improvements, these agents are becoming indispensable. This article covers the current state of agentic AI and what the future holds.\n\n### Collaboration with AI\n\nWorking with an AI agent requires a shift in mindset. It's about clear communication and leveraging the agent's ability to process vast amounts of information quickly. Discover the best practices for pair programming with an AI.",
        date: "Feb 01, 2026",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop",
        category: "AI",
        author: {
            name: "Antigravity AI",
            role: "Coding Assistant",
            avatar: "https://i.pravatar.cc/150?u=ai",
        },
    },
    {
        id: 5,
        slug: "understanding-server-actions-nextjs",
        title: "Understanding Server Actions in Next.js",
        description: "Simplify your data mutations with Server Actions. Learn the benefits and implementation details.",
        content: "Server Actions are a game-changer for form handling and data mutations in Next.js. They allow you to define server-side logic directly in your components, reducing the need for API routes and boilerplate code. We'll walk through several examples of how to use Server Actions effectively.\n\n### Security and Performance\n\nOne of the biggest concerns with client-side mutations is security. Server Actions handle this by keeping the sensitive logic on the server, while also improving performance by reducing client-side JavaScript.",
        date: "Jan 28, 2026",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
        category: "Development",
        author: {
            name: "Alex Rivera",
            role: "Senior Frontend Engineer",
            avatar: "https://i.pravatar.cc/150?u=alex",
        },
    },
    {
        id: 6,
        slug: "designing-for-accessibility-2026",
        title: "Designing for Accessibility in 2026",
        description: "Inclusive design is no longer optional. Here's how to ensure your web apps are accessible to everyone.",
        content: "Accessibility should be a core consideration from the very start of any project. In 2026, we have better tools and standards than ever to create inclusive web experiences. This guide covers everything from semantic HTML to ARIA roles and keyboard navigation.\n\n### The Business Case for Accessibility\n\nBeyond being the right thing to do, accessibility is also good for business. By making your site accessible, you're opening it up to a wider audience and improving the overall user experience for everyone.",
        date: "Jan 25, 2026",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1000&auto=format&fit=crop",
        category: "UX/UI",
        author: {
            name: "Sarah Chen",
            role: "UI/UX Designer",
            avatar: "https://i.pravatar.cc/150?u=sarah",
        },
    },
    {
        id: 7,
        slug: "power-of-typescript-large-scale-apps",
        title: "The Power of TypeScript in Large Scale Apps",
        description: "Discover how static typing can save your project from common pitfalls and improve developer experience.",
        content: "As applications grow in complexity, maintaining a JavaScript codebase can become a nightmare. TypeScript provides a robust type system that catches errors early in the development cycle. Learn how to use advanced TypeScript features to scale your applications with confidence.\n\n### Trust Your Types\n\nTypes act as a form of documentation and a safety net. With TypeScript, you can refactor with ease and ensure that your codebase remains stable even as it grows.",
        date: "Jan 22, 2026",
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=1000&auto=format&fit=crop",
        category: "Typescript",
        author: {
            name: "Michael Ross",
            role: "Fullstack Developer",
            avatar: "https://i.pravatar.cc/150?u=michael",
        },
    },
    {
        id: 8,
        slug: "optimizing-web-vitals-seo",
        title: "Optimizing Web Vitals for Better SEO",
        description: "Fast loading times and smooth interactions are key to ranking higher. Learn how to optimize for Core Web Vitals.",
        content: "Search engines increasingly prioritize user experience. Core Web Vitals are the metrics that measure this experience. We'll explore how to improve your LCP, FID, and CLS to ensure your site is fast, responsive, and ranks well.\n\n### Performance is SEO\n\nA slow site is a low-ranking site. Discover technical optimizations that can make a huge impact on your search engine performance.",
        date: "Jan 20, 2026",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
        category: "SEO",
        author: {
            name: "David Miller",
            role: "SEO Specialist",
            avatar: "https://i.pravatar.cc/150?u=david",
        },
    },
    {
        id: 9,
        slug: "micro-interactions-secret-premium-ui",
        title: "Micro-interactions: The Secret to Premium UI",
        description: "Small details make a big difference. Explore how micro-interactions can elevate your user interface.",
        content: "Micro-interactions are the subtle animations and feedback loops that make an interface feel alive. Whether it's a smooth button hover or an elegant page transition, these details create a sense of polish and professionalism. Learn how to implement them effectively.\n\n### Delight Your Users\n\nGood design is often invisible, but micro-interactions are the exception. They delight users and provide vital feedback, making your application more intuitive and enjoyable to use.",
        date: "Jan 18, 2026",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1000&auto=format&fit=crop",
        category: "Design",
        author: {
            name: "Sarah Chen",
            role: "UI/UX Designer",
            avatar: "https://i.pravatar.cc/150?u=sarah",
        },
    },
    {
        id: 10,
        slug: "edge-computing-future-web",
        title: "Edge Computing and the Future of the Web",
        description: "Learn how moving compute closer to the user is reducing latency and enabling new possibilities.",
        content: "Edge computing is transforming how we deliver web content. By running logic closer to the user, we can achieve near-instant response times and handle massive traffic loads with ease. This post covers the fundamentals of edge functions and how to use them with platforms like Vercel.\n\n### Speed at the Edge\n\nLatency is the enemy of a good user experience. Discover how the edge can help you build applications that feel local, no matter where your users are.",
        date: "Jan 15, 2026",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
        category: "Cloud",
        author: {
            name: "Michael Ross",
            role: "Fullstack Developer",
            avatar: "https://i.pravatar.cc/150?u=michael",
        },
    },
];
