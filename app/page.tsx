'use client'

import BlackjackMiniApp from '../components/BlackjackMiniApp'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto">
        <BlackjackMiniApp />
      </div>
    </main>
  )
}
