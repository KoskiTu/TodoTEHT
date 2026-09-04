import express from 'express'
import cors from 'cors'
import todoRouter from './routes/todoRouter.js'


const port = process.env.PORT || 3001

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use('/',todoRouter)
//app.listen(port)

app.use((err,req,res,next) => {
    const statusCode = err.status || 500
    res.status(statusCode).json({
        error: {
            message: err.message,
            status: statusCode
        }
    })
})

/*app.get('/', (req, res, next) => {
    pool.query('SELECT * FROM task', (err, result) => {
        if (err) {
            return next (err)
        }
        res.status(200).json(result.rows || [])
    })
})

app.post('/tasks', (req, res) => {
    const pool = openDb()
    const { description } = req.body

    if (!description) {
        return res.status(400).json({ error: 'Task description is required' })
    }

    pool.query(
        'INSERT INTO task (description) VALUES ($1) RETURNING *',
        [description],
        (err, result) => {
            if (err) {
                console.error(err.message)
                return res.status(500).json({ error: 'Internal server error' })
            }
            res.status(201).json(result.rows[0])
        }
    )
})

app.delete('/tasks/:id', (req, res) => {
    const pool = openDb()
    const { id } = req.params
    console.log(`Deleting task with id: ${id}`)

    pool.query('DELETE FROM task WHERE id = $1', [id], (err, result) => {
        if (err) {
            console.error(err.message)
            return res.status(500).json({ error: 'Internal server error' })
        }
        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Task not found' })
        }
        return res.status(200).json({ id: id })
    })
})*/

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`)
})