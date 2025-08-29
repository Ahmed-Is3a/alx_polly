"use client"

import { useEffect } from 'react'
import { useAuth } from '@/context/AuthContext'

export function RequireAuth({ children }: { children: React.ReactNode }) {
	const { user, isLoading } = useAuth()

	useEffect(() => {
		if (!isLoading && !user) {
			window.location.href = '/auth/login'
		}
	}, [isLoading, user])

	if (isLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<p className="text-gray-600">Checking authentication...</p>
			</div>
		)
	}

	if (!user) return null

	return <>{children}</>
}
