'use client'

import { useState } from 'react'
import { Plus, Trash2, X } from 'lucide-react'
import { Question, QuestionType } from '@/types'

interface QuestionFormProps {
  question: Question
  index: number
  onChange: (index: number, question: Question) => void
  onRemove: (index: number) => void
}

export default function QuestionForm({
  question,
  index,
  onChange,
  onRemove,
}: QuestionFormProps) {
  const [newOption, setNewOption] = useState('')

  const handleTypeChange = (type: QuestionType) => {
    const updatedQuestion: Question = {
      ...question,
      type,
      options:
        type === QuestionType.CHECKBOX ? question.options || [] : undefined,
      correctAnswer:
        type === QuestionType.CHECKBOX ? undefined : question.correctAnswer,
      correctAnswers:
        type === QuestionType.CHECKBOX
          ? question.correctAnswers || []
          : undefined,
    }
    onChange(index, updatedQuestion)
  }

  const handleTextChange = (text: string) => {
    onChange(index, { ...question, text })
  }

  const handleCorrectAnswerChange = (answer: string) => {
    onChange(index, { ...question, correctAnswer: answer })
  }

  const addOption = () => {
    if (newOption.trim() && question.options) {
      const updatedOptions = [...question.options, newOption.trim()]
      onChange(index, { ...question, options: updatedOptions })
      setNewOption('')
    }
  }

  const removeOption = (optionIndex: number) => {
    if (question.options) {
      const updatedOptions = question.options.filter(
        (_, i) => i !== optionIndex
      )
      onChange(index, { ...question, options: updatedOptions })
    }
  }

  const toggleCorrectAnswer = (option: string) => {
    if (question.correctAnswers) {
      const isCorrect = question.correctAnswers.includes(option)
      const updatedCorrectAnswers = isCorrect
        ? question.correctAnswers.filter((a) => a !== option)
        : [...question.correctAnswers, option]
      onChange(index, { ...question, correctAnswers: updatedCorrectAnswers })
    }
  }

  return (
    <div className="card mb-6 p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          Question {index + 1}
        </h3>
        <button
          onClick={() => onRemove(index)}
          className="p-1 text-red-500 hover:text-red-700"
          title="Delete question"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Question Text
          </label>
          <textarea
            value={question.text}
            onChange={(e) => handleTextChange(e.target.value)}
            className="input"
            rows={3}
            placeholder="Enter question text..."
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Question Type
          </label>
          <select
            value={question.type}
            onChange={(e) => handleTypeChange(e.target.value as QuestionType)}
            className="input"
          >
            <option value={QuestionType.BOOLEAN}>True/False</option>
            <option value={QuestionType.INPUT}>Text Input</option>
            <option value={QuestionType.CHECKBOX}>Multiple Choice</option>
          </select>
        </div>

        {question.type === QuestionType.BOOLEAN && (
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Correct Answer
            </label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name={`correct-${index}`}
                  value="true"
                  checked={question.correctAnswer === 'true'}
                  onChange={(e) => handleCorrectAnswerChange(e.target.value)}
                  className="mr-2"
                />
                True
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name={`correct-${index}`}
                  value="false"
                  checked={question.correctAnswer === 'false'}
                  onChange={(e) => handleCorrectAnswerChange(e.target.value)}
                  className="mr-2"
                />
                False
              </label>
            </div>
          </div>
        )}

        {question.type === QuestionType.INPUT && (
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Correct Answer
            </label>
            <input
              type="text"
              value={question.correctAnswer || ''}
              onChange={(e) => handleCorrectAnswerChange(e.target.value)}
              className="input"
              placeholder="Enter correct answer..."
              required
            />
          </div>
        )}

        {question.type === QuestionType.CHECKBOX && (
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Answer Options
              </label>
              <div className="mb-3 space-y-2">
                {question.options?.map((option, optionIndex) => (
                  <div
                    key={optionIndex}
                    className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
                  >
                    <label className="flex flex-1 items-center">
                      <input
                        type="checkbox"
                        checked={
                          question.correctAnswers?.includes(option) || false
                        }
                        onChange={() => toggleCorrectAnswer(option)}
                        className="mr-3"
                      />
                      <span
                        className={
                          question.correctAnswers?.includes(option)
                            ? 'font-medium text-green-700'
                            : ''
                        }
                      >
                        {option}
                      </span>
                    </label>
                    <button
                      onClick={() => removeOption(optionIndex)}
                      className="p-1 text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newOption}
                  onChange={(e) => setNewOption(e.target.value)}
                  className="input flex-1"
                  placeholder="Add new option..."
                  onKeyPress={(e) => e.key === 'Enter' && addOption()}
                />
                <button
                  type="button"
                  onClick={addOption}
                  className="btn btn-secondary"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
