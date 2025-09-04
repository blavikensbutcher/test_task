'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Calendar, FileText, CheckCircle } from 'lucide-react'
import { quizApi } from '@/lib/api'
import { Quiz, QuestionType } from '@/types'

export default function QuizDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [quiz, setQuiz] = useState<Quiz | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (params.id) {
      fetchQuiz(params.id as string)
    }
  }, [params.id])

  const fetchQuiz = async (id: string) => {
    try {
      setLoading(true)
      const data = await quizApi.getQuizById(id)
      setQuiz(data)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading quiz')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getQuestionTypeLabel = (type: QuestionType) => {
    switch (type) {
      case QuestionType.BOOLEAN:
        return 'True/False'
      case QuestionType.INPUT:
        return 'Text Input'
      case QuestionType.CHECKBOX:
        return 'Multiple Choice'
      default:
        return type
    }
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
        <button onClick={() => router.push('/')} className="btn btn-primary">
          Back to List
        </button>
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="py-12 text-center">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">
          Quiz not found
        </h2>
        <button onClick={() => router.push('/')} className="btn btn-primary">
          Back to List
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-0">
      <div className="mb-8">
        <button
          onClick={() => router.push('/')}
          className="mb-4 flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to List
        </button>

        <h1 className="mb-2 text-3xl font-bold text-gray-900">{quiz.title}</h1>

        <div className="flex items-center space-x-6 text-sm text-gray-600">
          <div className="flex items-center">
            <FileText className="mr-2 h-4 w-4" />
            {quiz.questions.length}{' '}
            {quiz.questions.length === 1 ? 'question' : 'questions'}
          </div>
          <div className="flex items-center">
            <Calendar className="mr-2 h-4 w-4" />
            Created {formatDate(quiz.createdAt)}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {quiz.questions.map((question, index) => (
          <div key={question.id} className="card p-6">
            <div className="mb-4 flex items-start justify-between">
              <div className="flex-1">
                <div className="mb-2 flex items-center space-x-3">
                  <span className="rounded bg-primary-100 px-2.5 py-0.5 text-sm font-medium text-primary-800">
                    Question {index + 1}
                  </span>
                  <span className="rounded bg-gray-100 px-2.5 py-0.5 text-sm font-medium text-gray-800">
                    {getQuestionTypeLabel(question.type)}
                  </span>
                </div>
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  {question.text}
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {question.type === QuestionType.BOOLEAN && (
                <div className="space-y-2">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <input
                        type="radio"
                        checked={question.correctAnswer === 'true'}
                        readOnly
                        className="mr-2"
                      />
                      <span
                        className={
                          question.correctAnswer === 'true'
                            ? 'font-medium text-green-700'
                            : 'text-gray-600'
                        }
                      >
                        True
                      </span>
                      {question.correctAnswer === 'true' && (
                        <CheckCircle className="ml-2 h-4 w-4 text-green-600" />
                      )}
                    </div>
                    <div className="flex items-center">
                      <input
                        type="radio"
                        checked={question.correctAnswer === 'false'}
                        readOnly
                        className="mr-2"
                      />
                      <span
                        className={
                          question.correctAnswer === 'false'
                            ? 'font-medium text-green-700'
                            : 'text-gray-600'
                        }
                      >
                        False
                      </span>
                      {question.correctAnswer === 'false' && (
                        <CheckCircle className="ml-2 h-4 w-4 text-green-600" />
                      )}
                    </div>
                  </div>
                </div>
              )}

              {question.type === QuestionType.INPUT && (
                <div className="rounded-lg bg-gray-50 p-4">
                  <div className="flex items-center">
                    <span className="mr-2 text-sm font-medium text-gray-700">
                      Correct Answer:
                    </span>
                    <span className="font-medium text-green-700">
                      {question.correctAnswer}
                    </span>
                    <CheckCircle className="ml-2 h-4 w-4 text-green-600" />
                  </div>
                </div>
              )}

              {question.type === QuestionType.CHECKBOX && question.options && (
                <div className="space-y-2">
                  {question.options.map((option, optionIndex) => (
                    <div
                      key={optionIndex}
                      className="flex items-center rounded-lg bg-gray-50 p-3"
                    >
                      <input
                        type="checkbox"
                        checked={
                          question.correctAnswers?.includes(option) || false
                        }
                        readOnly
                        className="mr-3"
                      />
                      <span
                        className={
                          question.correctAnswers?.includes(option)
                            ? 'font-medium text-green-700'
                            : 'text-gray-600'
                        }
                      >
                        {option}
                      </span>
                      {question.correctAnswers?.includes(option) && (
                        <CheckCircle className="ml-2 h-4 w-4 text-green-600" />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <button onClick={() => router.push('/')} className="btn btn-primary">
          Back to list
        </button>
      </div>
    </div>
  )
}
