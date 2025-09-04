export enum QuestionType {
  BOOLEAN = 'BOOLEAN',
  INPUT = 'INPUT',
  CHECKBOX = 'CHECKBOX'
}

export interface CreateQuestionDto {
  text: string;
  type: QuestionType;
  options?: string[];
  correctAnswer?: string;
  correctAnswers?: string[];
}

export interface CreateQuizDto {
  title: string;
  questions: CreateQuestionDto[];
}

export interface QuizResponse {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  questions: QuestionResponse[];
}

export interface QuestionResponse {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
  correctAnswer?: string;
  correctAnswers?: string[];
}

export interface QuizListItem {
  id: string;
  title: string;
  questionCount: number;
  createdAt: string;
  updatedAt: string;
}
