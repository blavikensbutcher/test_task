'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Save } from 'lucide-react'
import { quizApi } from '@/lib/api'
import { Question, QuestionType, CreateQuizData } from '@/types'
import QuestionForm from '@/components/QuestionForm'

export default function CreateQuizPage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [questions, setQuestions] = useState<Question[]>([
    {
      text: '',
      type: QuestionType.BOOLEAN,
      correctAnswer: 'true',
    },
  ])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        text: '',
        type: QuestionType.BOOLEAN,
        correctAnswer: 'true',
      },
    ])
  }

  const updateQuestion = (index: number, updatedQuestion: Question) => {
    const newQuestions = [...questions]
    newQuestions[index] = updatedQuestion
    setQuestions(newQuestions)
  }

  const removeQuestion = (index: number) => {
    if (questions.length > 1) {
      const newQuestions = questions.filter((_, i) => i !== index)
      setQuestions(newQuestions)
    }
  }

  const validateForm = (): string | null => {
    if (!title.trim()) {
      return 'Quiz title is required'
    }

    if (questions.length === 0) {
      return 'Add at least one question'
    }

    for (let i = 0; i < questions.length; i++) {
      const question = questions[i]

      if (!question.text.trim()) {
        return `Question ${i + 1}: question text is required`
      }

      if (question.type === QuestionType.BOOLEAN) {
        if (!question.correctAnswer) {
          return `Question ${i + 1}: select correct answer`
        }
      }

      if (question.type === QuestionType.INPUT) {
        if (!question.correctAnswer?.trim()) {
          return `Question ${i + 1}: enter correct answer`
        }
      }

      if (question.type === QuestionType.CHECKBOX) {
        if (!question.options || question.options.length < 2) {
          return `Question ${i + 1}: add at least 2 answer options`
        }
        if (!question.correctAnswers || question.correctAnswers.length === 0) {
          return `Question ${i + 1}: select at least one correct answer`
        }
      }
    }

    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const quizData: CreateQuizData = {
        title: title.trim(),
        questions: questions.map((q) => ({
          text: q.text.trim(),
          type: q.type,
          options: q.options,
          correctAnswer: q.correctAnswer,
          correctAnswers: q.correctAnswers,
        })),
      }

      await quizApi.createQuiz(quizData)
      router.push('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error creating quiz')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-0">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Create New Quiz
        </h1>
        <p className="text-gray-600">Add title and questions for your quiz</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="card p-6">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            Basic Information
          </h2>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Quiz Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input"
              placeholder="Enter quiz title..."
              required
            />
          </div>
        </div>

        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              Questions ({questions.length})
            </h2>
            <button
              type="button"
              onClick={addQuestion}
              className="btn btn-secondary flex w-auto items-center"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Question
            </button>
          </div>

          <div className="space-y-6">
            {questions.map((question, index) => (
              <QuestionForm
                key={index}
                question={question}
                index={index}
                onChange={updateQuestion}
                onRemove={removeQuestion}
              />
            ))}
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="btn btn-secondary"
            disabled={loading}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <div className="flex items-center">
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-white"></div>
                Creating...
              </div>
            ) : (
              <div className="flex items-center">
                <Save className="mr-2 h-4 w-4" />
                Create Quiz
              </div>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
