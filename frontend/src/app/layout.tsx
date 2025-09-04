import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ScatteredText from '../components/ScatteredText'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Quiz Builder',
  description: 'Create and manage custom quizzes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <header>
            <nav className="border-b bg-white shadow-sm">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 justify-between">
                  <div className="flex items-center">
                    <a className="text-xl font-bold text-gray-900" href="/">
                      Quiz Builder
                    </a>
                  </div>
                  <div className="flex items-center space-x-4">
                    <a
                      href="/"
                      className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
                    >
                      All Quizzes
                    </a>
                    <a href="/create" className="btn btn-primary">
                      Create Quiz
                    </a>
                  </div>
                </div>
              </div>
            </nav>
          </header>
          <main className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
        <footer className="mt-auto border-t bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-center">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>Test task by</span>
                <ScatteredText
                  text="blavikensbutcher"
                  href="https://gitlab.com/blavikensbutcher.dev"
                  className="font-medium text-gray-900"
                />
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
