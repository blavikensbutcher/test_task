# Quiz Builder

A full-featured application for creating and managing quizzes with different types of questions.

## 🚀 Features

- **Quiz Creation** with different question types:
  - True/False (Boolean)
  - Text Input
  - Multiple Choice (Checkbox)
- **View all quizzes** with delete functionality
- **Detailed quiz view** for each quiz
- **Modern UI** with Tailwind CSS
- **TypeScript** for type safety
- **Data validation** with Zod
- **Responsive design**

## 🛠 Technologies

### Backend

- **Node.js** with Express.js
- **TypeScript**
- **Prisma** ORM with SQLite
- **Zod** for validation
- **ESLint** and **Prettier**

### Frontend

- **Next.js 14** with App Router
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **React Hook Form**
- **Axios** for API requests

## 📁 Project Structure

```
quiz-builder/
├── backend/                 # Backend application
│   ├── src/
│   │   ├── controllers/     # Controllers
│   │   ├── routes/         # Routes
│   │   ├── services/       # Business logic
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utilities
│   │   └── index.ts        # Entry point
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── seed.ts         # Seed data
│   └── package.json
├── frontend/               # Frontend application
│   ├── src/
│   │   ├── app/           # Next.js App Router
│   │   ├── components/    # React components
│   │   ├── lib/          # Utilities and API
│   │   └── types/        # TypeScript types
│   └── package.json
└── package.json           # Root package.json
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd quiz-builder

# Install dependencies for the entire project
npm run install:all
```

### 2. Backend Setup

```bash
cd backend

# Create .env file
cp env.example .env

# Generate Prisma client
npm run db:generate

# Create database
npm run db:push

# (Optional) Add test data
npm run db:seed
```

### 3. Frontend Setup

```bash
cd ../frontend

# Create .env.local file
cp env.example .env.local
```

### 4. Run the Application

#### Option 1: Run the entire project at once

```bash
# From the root directory
npm run dev
```

#### Option 2: Run separately

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

## 📚 API Endpoints

### Quiz Management

| Method   | Endpoint           | Description       |
| -------- | ------------------ | ----------------- |
| `POST`   | `/api/quizzes`     | Create a new quiz |
| `GET`    | `/api/quizzes`     | Get all quizzes   |
| `GET`    | `/api/quizzes/:id` | Get quiz by ID    |
| `DELETE` | `/api/quizzes/:id` | Delete quiz       |

### Example Quiz Creation

```json
POST /api/quizzes
{
  "title": "JavaScript Basics",
  "questions": [
    {
      "text": "Is JavaScript a statically typed language?",
      "type": "BOOLEAN",
      "correctAnswer": "false"
    },
    {
      "text": "What does typeof null return in JavaScript?",
      "type": "INPUT",
      "correctAnswer": "object"
    },
    {
      "text": "Which of the following are JavaScript data types?",
      "type": "CHECKBOX",
      "options": ["string", "number", "boolean", "object", "array", "function"],
      "correctAnswers": ["string", "number", "boolean", "object", "function"]
    }
  ]
}
```

## 🎯 Usage

### Creating a Quiz

1. Go to http://localhost:3000/create
2. Enter the quiz title
3. Add questions:
   - **True/False**: Select the correct answer
   - **Text Input**: Enter the correct answer
   - **Multiple Choice**: Add options and select correct ones
4. Click "Create Quiz"

### Viewing Quizzes

1. On the main page, view all created quizzes
2. Click "View" for detailed view
3. Use the trash icon to delete a quiz

## 🛠 Development

### Backend Commands

```bash
cd backend

# Development
npm run dev

# Build
npm run build

# Run production version
npm start

# Linting
npm run lint
npm run lint:fix

# Formatting
npm run format

# Database
npm run db:generate  # Generate client
npm run db:push      # Sync schema
npm run db:seed      # Fill with test data
```

### Frontend Commands

```bash
cd frontend

# Development
npm run dev

# Build
npm run build

# Run production version
npm start

# Linting
npm run lint

# Type checking
npm run type-check
```

## 🗄 Database

The project uses SQLite with Prisma ORM. The database is automatically created on first run.

### Schema

- **Quiz**: Main table with quiz information
- **Question**: Questions belonging to a quiz
- **QuestionType**: Enum for question types (BOOLEAN, INPUT, CHECKBOX)

## 🎨 Styling

The project uses Tailwind CSS with custom components:

- `.btn` - base button style
- `.btn-primary` - primary button
- `.btn-secondary` - secondary button
- `.btn-danger` - delete button
- `.input` - input field style
- `.card` - card style

## 🧪 Testing

For API testing you can use:

1. **Postman** or **Insomnia**
2. **curl** commands
3. Built-in application interface

### Example curl requests

```bash
# Get all quizzes
curl http://localhost:3001/api/quizzes

# Create quiz
curl -X POST http://localhost:3001/api/quizzes \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Quiz","questions":[{"text":"Test question?","type":"BOOLEAN","correctAnswer":"true"}]}'

# Get quiz by ID
curl http://localhost:3001/api/quizzes/{quiz-id}

# Delete quiz
curl -X DELETE http://localhost:3001/api/quizzes/{quiz-id}
```

## 🚀 Deployment

### Backend

1. Build the project: `npm run build`
2. Install dependencies: `npm ci --production`
3. Configure environment variables
4. Start: `npm start`

### Frontend

1. Build the project: `npm run build`
2. Start: `npm start`

## 📝 License

MIT License

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or issues, create an issue in the repository.
