"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { blogStorage } from "@/lib/blog-storage"
import type { Blog } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function EditBlogPage() {
  const router = useRouter()
  const params = useParams()
  const { user, isAuthenticated } = useAuth()
  const [blog, setBlog] = useState<Blog | null>(null)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }

    const blogId = params.id as string
    const foundBlog = blogStorage.getById(blogId)

    if (!foundBlog) {
      setError("Blog not found")
      return
    }

    if (foundBlog.authorId !== user?.id) {
      setError("You don't have permission to edit this blog")
      return
    }

    setBlog(foundBlog)
    setTitle(foundBlog.title)
    setDescription(foundBlog.description)
    setImage(foundBlog.image || "")
  }, [isAuthenticated, params.id, user, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!blog) return

    setIsLoading(true)

    blogStorage.update(blog.id, {
      title,
      description,
      image: image || undefined,
    })

    setIsLoading(false)
    router.push("/my-blogs")
  }

  if (!isAuthenticated) {
    return null
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto max-w-2xl px-4 py-8">
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-destructive">{error}</p>
              <Button onClick={() => router.push("/my-blogs")} className="mt-4 w-full">
                Go to My Blogs
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Edit Blog</CardTitle>
            <CardDescription>Update your blog post</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="Enter blog title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Write your blog content..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={10}
                  className="resize-none"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Image URL (optional)</Label>
                <Input
                  id="image"
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                />
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={isLoading} className="flex-1">
                  {isLoading ? "Updating..." : "Update Blog"}
                </Button>
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
