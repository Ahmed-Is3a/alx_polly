"use client"

import { useState, useEffect } from "react"
import { PollCard } from "@/components/polls/PollCard"
import { Button } from "@/components/ui/button"
import { Poll } from "@/types"

// Mock data for development
const mockPolls: Poll[] = [
  {
    id: "1",
    title: "What's your favorite programming language?",
    description: "Choose the programming language you enjoy working with the most",
    options: [
      { id: "1-1", text: "JavaScript/TypeScript", votes: 15 },
      { id: "1-2", text: "Python", votes: 12 },
      { id: "1-3", text: "Java", votes: 8 },
      { id: "1-4", text: "C++", votes: 5 }
    ],
    createdBy: "john_doe",
    isActive: true,
    allowMultipleVotes: false,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "2",
    title: "Best framework for web development?",
    description: "Which framework do you prefer for building web applications?",
    options: [
      { id: "2-1", text: "React", votes: 20 },
      { id: "2-2", text: "Vue.js", votes: 10 },
      { id: "2-3", text: "Angular", votes: 7 },
      { id: "2-4", text: "Svelte", votes: 3 }
    ],
    createdBy: "jane_smith",
    isActive: true,
    allowMultipleVotes: true,
    expiresAt: new Date("2024-02-15"),
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10")
  }
]

export default function PollsPage() {
  const [polls, setPolls] = useState<Poll[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Replace with actual API call
    setTimeout(() => {
      setPolls(mockPolls)
      setLoading(false)
    }, 1000)
  }, [])

  const handleVote = async (pollId: string, optionId: string) => {
    // TODO: Implement voting logic
    console.log(`Voting for option ${optionId} in poll ${pollId}`)
    
    // Update local state for demo
    setPolls(prev => prev.map(poll => {
      if (poll.id === pollId) {
        return {
          ...poll,
          options: poll.options.map(option => 
            option.id === optionId 
              ? { ...option, votes: option.votes + 1 }
              : option
          )
        }
      }
      return poll
    }))
  }

  const handleViewPoll = (pollId: string) => {
    // TODO: Navigate to poll detail page
    console.log(`Viewing poll ${pollId}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading polls...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Polls</h1>
            <p className="mt-2 text-gray-600">
              Discover and participate in polls created by the community
            </p>
          </div>
          <a href="/polls/create" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
            Create New Poll
          </a>
        </div>

        {polls.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">No polls yet</h3>
            <p className="text-gray-600 mb-4">Be the first to create a poll!</p>
            <a href="/polls/create" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
              Create Your First Poll
            </a>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {polls.map((poll) => (
              <PollCard
                key={poll.id}
                poll={poll}
                onVote={(optionId) => handleVote(poll.id, optionId)}
                onView={handleViewPoll}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
