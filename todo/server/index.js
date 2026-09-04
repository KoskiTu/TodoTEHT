import express from 'express'
import cors from 'cors'
import todoRouter from './routes/todoRouter.js'
import userRouter from './routes/userRouter.js'

const port = process.env.PORT || 3001
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

app.use('/tasks', todoRouter)
app.use('/users', userRouter)

// Virheenkäsittelyohjelmisto (Estää 500-virheen kun status on asetettu)
app.use((err, req, res, next) => {
  console.log('VIRHE:', err) // Tulostaa tarkan virheen konsoliin
  const statusCode = err.status || 500
  res.status(statusCode).json({ 
    error:{ 
        message: err.message,
        status: statusCode
    }
  })
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})