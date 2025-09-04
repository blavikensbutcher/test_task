import { Router } from 'express';
import { QuizController } from '../controllers/quizController';

const router = Router();
const quizController = new QuizController();

router.post('/', (req, res) => quizController.createQuiz(req, res));
router.get('/', (req, res) => quizController.getAllQuizzes(req, res));
router.get('/:id', (req, res) => quizController.getQuizById(req, res));
router.delete('/:id', (req, res) => quizController.deleteQuiz(req, res));

export default router;
