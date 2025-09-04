import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import quizRoutes from './routes/quizRoutes'

const app = express()
const PORT = process.env.PORT || 3002

app.use(helmet())
app.use(cors())
app.use(morgan('combined'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/quizzes', quizRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error(err.stack)
    res.status(500).json({
      success: false,
      error: 'Something went wrong!',
    })
  }
)

app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`)
  console.log(`📊 Health check: http://localhost:${PORT}/health`)
  console.log(`📝 API docs: http://localhost:${PORT}/api/quizzes`)
})
