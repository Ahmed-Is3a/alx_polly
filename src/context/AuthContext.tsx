"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import type { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase/client'

interface AuthContextValue {
	user: User | null
	session: Session | null
	isLoading: boolean
	signIn: (params: { email: string; password: string }) => Promise<{ error?: string }>
	signUp: (params: { email: string; password: string; username?: string }) => Promise<{ error?: string }>
	signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
	const [user, setUser] = useState<User | null>(null)
	const [session, setSession] = useState<Session | null>(null)
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {
		let mounted = true
		async function init() {
			const { data } = await supabase.auth.getSession()
			if (!mounted) return
			setSession(data.session)
			setUser(data.session?.user ?? null)
			setIsLoading(false)
		}
		init()

		const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
			setSession(newSession)
			setUser(newSession?.user ?? null)
		})
		return () => {
			sub.subscription.unsubscribe()
			mounted = false
		}
	}, [])

	async function signIn({ email, password }: { email: string; password: string }) {
		const { error } = await supabase.auth.signInWithPassword({ email, password })
		if (error) return { error: error.message }
		return {}
	}

	async function signUp({ email, password, username }: { email: string; password: string; username?: string }) {
		const { error } = await supabase.auth.signUp({
			email,
			password,
			options: { data: username ? { username } : undefined },
		})
		if (error) return { error: error.message }
		return {}
	}

	async function signOut() {
		await supabase.auth.signOut()
	}

	return (
		<AuthContext.Provider value={{ user, session, isLoading, signIn, signUp, signOut }}>
			{children}
		</AuthContext.Provider>
	)
}

export function useAuth() {
	const ctx = useContext(AuthContext)
	if (!ctx) throw new Error('useAuth must be used within AuthProvider')
	return ctx
}
