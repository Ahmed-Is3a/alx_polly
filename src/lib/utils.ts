import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

export function calculatePollResults(poll: any) {
  const totalVotes = poll.options.reduce((sum: number, option: any) => sum + option.votes, 0)
  
  return poll.options.map((option: any) => ({
    ...option,
    percentage: totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0
  }))
}

export function isPollExpired(poll: any): boolean {
  if (!poll.expiresAt) return false
  return new Date() > new Date(poll.expiresAt)
}
