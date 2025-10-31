"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { useAuth } from "@/lib/auth-context"
import { blogStorage } from "@/lib/blog-storage"
import type { Blog } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Pencil, Trash2 } from "lucide-react"

export default function MyBlogsPage() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const [blogs, setBlogs] = useState<Blog[]>([])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    if (user) {
      setBlogs(blogStorage.getByAuthor(user.id))
    }
  }, [isAuthenticated, user, router])

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this blog?")) {
      blogStorage.delete(id)
      setBlogs(blogs.filter((blog) => blog.id !== id))
    }
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">My Blogs</h1>
            <p className="mt-2 text-muted-foreground">Manage your blog posts</p>
          </div>
          <Button asChild>
            <Link href="/blogs/new">Create New Blog</Link>
          </Button>
        </div>

        {blogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <p className="text-lg text-muted-foreground">You haven't created any blogs yet.</p>
            <Button asChild className="mt-4">
              <Link href="/blogs/new">Create Your First Blog</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <Card key={blog.id} className="flex flex-col overflow-hidden">
                {blog.image && (
                  <div className="relative h-48 w-full overflow-hidden bg-muted">
                    <Image src={blog.image || "/placeholder.svg"} alt={blog.title} fill className="object-cover" />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
                  <CardDescription>{new Date(blog.createdAt).toLocaleDateString()}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="line-clamp-3 text-sm text-muted-foreground">{blog.description}</p>
                  <div className="mt-4 flex gap-2">
                    <Button asChild size="sm" variant="outline" className="flex-1 bg-transparent">
                      <Link href={`/blogs/edit/${blog.id}`}>
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                      </Link>
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
