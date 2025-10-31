export interface User {
  id: string
  email: string
  fullName: string
  avatar?: string
  createdAt: string
}

export interface Blog {
  id: string
  title: string
  description: string
  image?: string
  authorId: string
  authorName: string
  createdAt: string
  updatedAt: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}
