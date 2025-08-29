"use client"

import { LoginForm } from "@/components/auth/LoginForm"
import { LoginRequest } from "@/types"
import { useAuth } from "@/context/AuthContext"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const { signIn } = useAuth()
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (data: LoginRequest) => {
    setError(null)
    setLoading(true)
    const res = await signIn({ email: data.email, password: data.password })
    setLoading(false)
    if (res.error) {
      setError(res.error)
      return
    }
    router.push("/polls")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Welcome to PollApp</h1>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to your account to continue
          </p>
        </div>
        {error && (
          <div className="p-3 text-sm text-red-700 bg-red-100 border border-red-200 rounded">
            {error}
          </div>
        )}
        <LoginForm onSubmit={handleLogin} isLoading={loading} />
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Don't have an account? {""}
            <a href="/auth/register" className="font-medium text-blue-600 hover:text-blue-500">
              Sign up here
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
