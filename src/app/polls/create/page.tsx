"use client"

import { CreatePollForm } from "@/components/polls/CreatePollForm"
import { CreatePollRequest } from "@/types"

export default function CreatePollPage() {
  const handleCreatePoll = async (data: CreatePollRequest) => {
    // TODO: Implement poll creation logic
    console.log("Creating poll:", data)
    
    // TODO: Redirect to the new poll or polls list
    // router.push('/polls')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Create a New Poll</h1>
          <p className="mt-2 text-gray-600">
            Share your question with the community and gather opinions
          </p>
        </div>
        
        <CreatePollForm onSubmit={handleCreatePoll} />
      </div>
    </div>
  )
}
