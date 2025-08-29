"use client"

import { RegisterForm } from "@/components/auth/RegisterForm"
import { RegisterRequest } from "@/types"
import { useAuth } from "@/context/AuthContext"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
  const { signUp } = useAuth()
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleRegister = async (data: RegisterRequest) => {
    setError(null)
    setSuccess(null)
    setLoading(true)
    const res = await signUp({ email: data.email, password: data.password, username: data.username })
    setLoading(false)
    if (res.error) {
      setError(res.error)
      return
    }
    setSuccess("Registration successful. Please check your email to verify your account.")
    // Optionally redirect after a delay
    setTimeout(() => router.push('/auth/login'), 2500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Join PollApp</h1>
          <p className="mt-2 text-sm text-gray-600">
            Create your account to get started
          </p>
        </div>
        {error && (
          <div className="p-3 text-sm text-red-700 bg-red-100 border border-red-200 rounded">
            {error}
          </div>
        )}
        {success && (
          <div className="p-3 text-sm text-green-700 bg-green-100 border border-green-200 rounded">
            {success}
          </div>
        )}
        <RegisterForm onSubmit={handleRegister} isLoading={loading} />
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Already have an account? {""}
            <a href="/auth/login" className="font-medium text-blue-600 hover:text-blue-500">
              Sign in here
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
