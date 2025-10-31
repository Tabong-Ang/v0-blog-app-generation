import type { Blog } from "./types"

export const blogStorage = {
  getAll: (): Blog[] => {
    const data = localStorage.getItem("blogs")
    return data ? JSON.parse(data) : []
  },

  getById: (id: string): Blog | undefined => {
    const blogs = blogStorage.getAll()
    return blogs.find((blog) => blog.id === id)
  },

  getByAuthor: (authorId: string): Blog[] => {
    const blogs = blogStorage.getAll()
    return blogs.filter((blog) => blog.authorId === authorId)
  },

  create: (blog: Omit<Blog, "id" | "createdAt" | "updatedAt">): Blog => {
    const blogs = blogStorage.getAll()
    const newBlog: Blog = {
      ...blog,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    blogs.push(newBlog)
    localStorage.setItem("blogs", JSON.stringify(blogs))
    return newBlog
  },

  update: (id: string, updates: Partial<Blog>): Blog | null => {
    const blogs = blogStorage.getAll()
    const index = blogs.findIndex((blog) => blog.id === id)

    if (index === -1) return null

    blogs[index] = {
      ...blogs[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    localStorage.setItem("blogs", JSON.stringify(blogs))
    return blogs[index]
  },

  delete: (id: string): boolean => {
    const blogs = blogStorage.getAll()
    const filtered = blogs.filter((blog) => blog.id !== id)

    if (filtered.length === blogs.length) return false

    localStorage.setItem("blogs", JSON.stringify(filtered))
    return true
  },
}
