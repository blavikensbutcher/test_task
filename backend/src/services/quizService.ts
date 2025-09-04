import { PrismaClient } from '@prisma/client';
import { CreateQuizDto, QuizResponse, QuestionResponse, QuizListItem } from '../types';

const prisma = new PrismaClient();

export class QuizService {
  async createQuiz(quizData: CreateQuizDto): Promise<QuizResponse> {
    const quiz = await prisma.quiz.create({
      data: {
        title: quizData.title,
        questions: {
          create: quizData.questions.map(question => ({
            text: question.text,
            type: question.type,
            options: question.options ? JSON.stringify(question.options) : null,
            correctAnswer: question.correctAnswer || null,
            correctAnswers: question.correctAnswers ? JSON.stringify(question.correctAnswers) : null,
          }))
        }
      },
      include: {
        questions: true
      }
    });

    return this.mapQuizToResponse(quiz);
  }

  async getAllQuizzes(): Promise<QuizListItem[]> {
    const quizzes = await prisma.quiz.findMany({
      include: {
        _count: {
          select: { questions: true }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return quizzes.map(quiz => ({
      id: quiz.id,
      title: quiz.title,
      questionCount: quiz._count.questions,
      createdAt: quiz.createdAt.toISOString(),
      updatedAt: quiz.updatedAt.toISOString(),
    }));
  }

  async getQuizById(id: string): Promise<QuizResponse | null> {
    const quiz = await prisma.quiz.findUnique({
      where: { id },
      include: {
        questions: true
      }
    });

    if (!quiz) {
      return null;
    }

    return this.mapQuizToResponse(quiz);
  }

  async deleteQuiz(id: string): Promise<boolean> {
    try {
      await prisma.quiz.delete({
        where: { id }
      });
      return true;
    } catch (error) {
      return false;
    }
  }

  private mapQuizToResponse(quiz: any): QuizResponse {
    return {
      id: quiz.id,
      title: quiz.title,
      createdAt: quiz.createdAt.toISOString(),
      updatedAt: quiz.updatedAt.toISOString(),
      questions: quiz.questions.map((question: any): QuestionResponse => ({
        id: question.id,
        text: question.text,
        type: question.type,
        options: question.options ? JSON.parse(question.options) : undefined,
        correctAnswer: question.correctAnswer || undefined,
        correctAnswers: question.correctAnswers ? JSON.parse(question.correctAnswers) : undefined,
      }))
    };
  }
}
