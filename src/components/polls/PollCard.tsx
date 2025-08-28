"use client"

import { Poll } from "@/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { formatDate, calculatePollResults, isPollExpired } from "@/lib/utils"

interface PollCardProps {
  poll: Poll
  onVote?: (optionId: string) => void
  onView?: (pollId: string) => void
  showResults?: boolean
}

export function PollCard({ poll, onVote, onView, showResults = false }: PollCardProps) {
  const results = calculatePollResults(poll)
  const expired = isPollExpired(poll)

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl">{poll.title}</CardTitle>
        {poll.description && (
          <CardDescription>{poll.description}</CardDescription>
        )}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Created by {poll.createdBy}</span>
          <span>{formatDate(poll.createdAt)}</span>
        </div>
        {poll.expiresAt && (
          <div className="text-sm text-muted-foreground">
            {expired ? "Expired" : `Expires: ${formatDate(poll.expiresAt)}`}
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        {showResults ? (
          <div className="space-y-3">
            {results.map((option) => (
              <div key={option.id} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{option.text}</span>
                  <span className="font-medium">{option.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${option.percentage}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground">
                  {option.votes} vote{option.votes !== 1 ? 's' : ''}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {poll.options.map((option) => (
              <Button
                key={option.id}
                variant="outline"
                className="w-full justify-start h-auto py-3 px-4"
                onClick={() => onVote?.(option.id)}
                disabled={expired}
              >
                {option.text}
              </Button>
            ))}
          </div>
        )}
        
        <div className="flex gap-2 pt-2">
          {onView && (
            <Button
              variant="outline"
              onClick={() => onView(poll.id)}
              className="flex-1"
            >
              View Details
            </Button>
          )}
          {!showResults && !expired && (
            <Button
              variant="outline"
              onClick={() => onView?.(poll.id)}
              className="flex-1"
            >
              View Results
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
