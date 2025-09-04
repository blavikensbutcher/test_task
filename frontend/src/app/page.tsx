'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Trash2, Calendar, FileText } from 'lucide-react'
import { quizApi } from '@/lib/api'
import { QuizListItem } from '@/types'

export default function HomePage() {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchQuizzes()
  }, [])

  const fetchQuizzes = async () => {
    try {
      setLoading(true)
      const data = await quizApi.getAllQuizzes()
      setQuizzes(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading quizzes')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteQuiz = async (id: string) => {
    if (!confirm('Are you sure you want to delete this quiz?')) {
      return
    }

    try {
      await quizApi.deleteQuiz(id)
      setQuizzes(quizzes.filter((quiz) => quiz.id !== id))
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error deleting quiz')
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="py-12 text-center">
        <div className="mb-4 text-red-600">{error}</div>
        <button onClick={fetchQuizzes} className="btn btn-primary">
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="px-4 sm:px-0">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">All Quizzes</h1>
        <p className="text-gray-600">View and manage your quizzes</p>
      </div>

      {quizzes.length === 0 ? (
        <div className="py-12 text-center">
          <FileText className="mx-auto mb-4 h-12 w-12 text-gray-400" />
          <h3 className="mb-2 text-lg font-medium text-gray-900">No Quizzes</h3>
          <p className="mb-6 text-gray-600">
            Start by creating your first quiz
          </p>
          <Link href="/create" className="btn btn-primary">
            Create Quiz
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="card p-6">
              <div className="mb-4 flex items-start justify-between">
                <h3 className="line-clamp-2 text-lg font-semibold text-gray-900">
                  {quiz.title}
                </h3>
                <button
                  onClick={() => handleDeleteQuiz(quiz.id)}
                  className="p-1 text-red-500 hover:text-red-700"
                  title="Delete quiz"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mb-4 space-y-2">
                <div className="flex items-center text-sm text-gray-600">
                  <FileText className="mr-2 h-4 w-4" />
                  {quiz.questionCount}{' '}
                  {quiz.questionCount === 1 ? 'question' : 'questions'}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="mr-2 h-4 w-4" />
                  {formatDate(quiz.createdAt)}
                </div>
              </div>

              <Link
                href={`/quizzes/${quiz.id}`}
                className="btn btn-primary w-full"
              >
                View
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
