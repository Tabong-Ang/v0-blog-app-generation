"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { blogStorage } from "@/lib/blog-storage"
import type { Blog } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [blogs, setBlogs] = useState<Blog[]>([])

  useEffect(() => {
    setBlogs(blogStorage.getAll())
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">All Blogs</h1>
          <p className="mt-2 text-muted-foreground">Discover stories from our community</p>
        </div>

        {blogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <p className="text-lg text-muted-foreground">No blogs yet. Be the first to create one!</p>
            <Button asChild className="mt-4">
              <Link href="/blogs/new">Create Blog</Link>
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
                  <CardDescription>By {blog.authorName}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="line-clamp-3 text-sm text-muted-foreground">{blog.description}</p>
                  <p className="mt-4 text-xs text-muted-foreground">{new Date(blog.createdAt).toLocaleDateString()}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
