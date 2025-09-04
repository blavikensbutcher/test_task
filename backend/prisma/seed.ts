import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample quiz
  const quiz = await prisma.quiz.create({
    data: {
      title: 'JavaScript Basics Quiz',
      questions: {
        create: [
          {
            text: 'JavaScript is a statically typed language.',
            type: 'BOOLEAN',
            correctAnswer: 'false'
          },
          {
            text: 'What is the result of typeof null in JavaScript?',
            type: 'INPUT',
            correctAnswer: 'object'
          },
          {
            text: 'Which of the following are JavaScript data types?',
            type: 'CHECKBOX',
            options: JSON.stringify(['string', 'number', 'boolean', 'object', 'array', 'function']),
            correctAnswers: JSON.stringify(['string', 'number', 'boolean', 'object', 'function'])
          }
        ]
      }
    }
  });

  console.log('✅ Sample quiz created:', quiz.title);
  console.log('📊 Quiz ID:', quiz.id);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
