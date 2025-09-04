import { z } from 'zod';
import { QuestionType } from '../types';

export const createQuestionSchema = z.object({
  text: z.string().min(1, 'Question text is required'),
  type: z.nativeEnum(QuestionType),
  options: z.array(z.string()).optional(),
  correctAnswer: z.string().optional(),
  correctAnswers: z.array(z.string()).optional(),
}).refine((data) => {
  if (data.type === QuestionType.CHECKBOX) {
    return data.options && data.options.length > 0 && data.correctAnswers && data.correctAnswers.length > 0;
  }
  if (data.type === QuestionType.BOOLEAN) {
    return data.correctAnswer === 'true' || data.correctAnswer === 'false';
  }
  if (data.type === QuestionType.INPUT) {
    return data.correctAnswer && data.correctAnswer.length > 0;
  }
  return true;
}, {
  message: 'Invalid question configuration for the selected type'
});

export const createQuizSchema = z.object({
  title: z.string().min(1, 'Quiz title is required'),
  questions: z.array(createQuestionSchema).min(1, 'At least one question is required'),
});
