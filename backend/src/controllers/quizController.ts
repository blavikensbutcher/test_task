import { Request, Response } from 'express'
import { QuizService } from '../services/quizService'
import { createQuizSchema } from '../utils/validation'

const quizService = new QuizService()

export class QuizController {
  async createQuiz(req: Request, res: Response): Promise<void> {
    try {
      const validatedData = createQuizSchema.parse(req.body)
      const quiz = await quizService.createQuiz(validatedData)

      res.status(201).json({
        success: true,
        data: quiz,
      })
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({
          success: false,
          error: error.message,
        })
      } else {
        res.status(500).json({
          success: false,
          error: 'Internal server error',
        })
      }
    }
  }

  async getAllQuizzes(req: Request, res: Response): Promise<void> {
    try {
      const quizzes = await quizService.getAllQuizzes()

      res.json({
        success: true,
        data: quizzes,
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }

  async getQuizById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params
      const quiz = await quizService.getQuizById(id)

      if (!quiz) {
        res.status(404).json({
          success: false,
          error: 'Quiz not found',
        })
        return
      }

      res.json({
        success: true,
        data: quiz,
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }

  async deleteQuiz(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params
      const deleted = await quizService.deleteQuiz(id)

      if (!deleted) {
        res.status(404).json({
          success: false,
          error: 'Quiz not found',
        })
        return
      }

      res.json({
        success: true,
        message: 'Quiz deleted successfully',
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Internal server error',
      })
    }
  }
}
