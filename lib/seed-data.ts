import type { User, Blog } from "./types"

export function seedData() {
  // Check if data already exists
  const existingUsers = localStorage.getItem("users")
  const existingBlogs = localStorage.getItem("blogs")

  if (existingUsers && existingBlogs) {
    return // Data already seeded
  }

  // Sample users
  const users: (User & { password: string })[] = [
    {
      id: "user-1",
      email: "john.doe@example.com",
      fullName: "John Doe",
      password: "password123",
      avatar: "/professional-man-avatar.png",
      createdAt: new Date("2024-01-15").toISOString(),
    },
    {
      id: "user-2",
      email: "jane.smith@example.com",
      fullName: "Jane Smith",
      password: "password123",
      avatar: "/professional-woman-avatar.png",
      createdAt: new Date("2024-02-20").toISOString(),
    },
    {
      id: "user-3",
      email: "alex.johnson@example.com",
      fullName: "Alex Johnson",
      password: "password123",
      avatar: "/professional-avatar.png",
      createdAt: new Date("2024-03-10").toISOString(),
    },
  ]

  // Sample blogs
  const blogs: Blog[] = [
    {
      id: "blog-1",
      title: "Getting Started with Next.js 15",
      description:
        "Learn how to build modern web applications with Next.js 15. This comprehensive guide covers everything from setup to deployment, including the new App Router, Server Components, and more. Perfect for beginners and experienced developers alike.",
      image: "/nextjs-coding-laptop.jpg",
      authorId: "user-1",
      authorName: "John Doe",
      createdAt: new Date("2024-10-15").toISOString(),
      updatedAt: new Date("2024-10-15").toISOString(),
    },
    {
      id: "blog-2",
      title: "The Future of Web Development",
      description:
        "Exploring emerging trends in web development including AI integration, edge computing, and serverless architectures. Discover how these technologies are shaping the future of the web and what it means for developers.",
      image: "/futuristic-technology-web.jpg",
      authorId: "user-2",
      authorName: "Jane Smith",
      createdAt: new Date("2024-10-20").toISOString(),
      updatedAt: new Date("2024-10-20").toISOString(),
    },
    {
      id: "blog-3",
      title: "Mastering TypeScript in 2024",
      description:
        "A deep dive into TypeScript's advanced features and best practices. Learn about generics, utility types, decorators, and how to write type-safe code that scales. Includes real-world examples and practical tips.",
      image: "/typescript-code-editor.jpg",
      authorId: "user-1",
      authorName: "John Doe",
      createdAt: new Date("2024-10-25").toISOString(),
      updatedAt: new Date("2024-10-25").toISOString(),
    },
    {
      id: "blog-4",
      title: "Building Scalable APIs with Node.js",
      description:
        "Best practices for designing and implementing RESTful APIs that can handle millions of requests. Covers authentication, rate limiting, caching strategies, and performance optimization techniques.",
      image: "/api-server-architecture.jpg",
      authorId: "user-3",
      authorName: "Alex Johnson",
      createdAt: new Date("2024-10-28").toISOString(),
      updatedAt: new Date("2024-10-28").toISOString(),
    },
    {
      id: "blog-5",
      title: "CSS Grid vs Flexbox: When to Use Each",
      description:
        "Understanding the differences between CSS Grid and Flexbox, and knowing when to use each layout system. Includes practical examples, common patterns, and tips for creating responsive designs.",
      image: "/css-layout-design.jpg",
      authorId: "user-2",
      authorName: "Jane Smith",
      createdAt: new Date("2024-10-30").toISOString(),
      updatedAt: new Date("2024-10-30").toISOString(),
    },
    {
      id: "blog-6",
      title: "React Performance Optimization Tips",
      description:
        "Learn how to make your React applications faster and more efficient. Covers memoization, code splitting, lazy loading, and profiling techniques to identify and fix performance bottlenecks.",
      image: "/react-performance-optimization.png",
      authorId: "user-3",
      authorName: "Alex Johnson",
      createdAt: new Date("2024-11-01").toISOString(),
      updatedAt: new Date("2024-11-01").toISOString(),
    },
  ]

  // Save to localStorage
  localStorage.setItem("users", JSON.stringify(users))
  localStorage.setItem("blogs", JSON.stringify(blogs))
}
