import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Create and Vote on Polls
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            PollApp is a modern platform for creating engaging polls, gathering opinions, 
            and making decisions together. Simple, fast, and user-friendly.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="/polls" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8">
              Browse Polls
            </a>
            <a href="/polls/create" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 px-8">
              Create Poll
            </a>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Easy Creation</CardTitle>
              <CardDescription>
                Create polls in seconds with our intuitive interface
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Add multiple options, set expiration dates, and customize your polls 
                to match your needs.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Real-time Results</CardTitle>
              <CardDescription>
                See results update instantly as people vote
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Watch your polls come to life with live updates and 
                beautiful visualizations of the results.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Secure & Private</CardTitle>
              <CardDescription>
                Your data is protected with modern security practices
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                User authentication, secure voting, and privacy controls 
                ensure your polls are safe and trustworthy.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to get started?
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Join thousands of users creating and participating in polls
          </p>
          <a href="/auth/register" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8">
            Sign Up Now
          </a>
        </div>
      </div>
    </div>
  )
}
