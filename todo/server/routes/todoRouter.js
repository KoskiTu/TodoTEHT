import { Router } from 'express'
import { pool } from '../helper/db.js'
import { auth } from '../helper/auth.js'

const router = Router()

router.get('/', (req, res, next) => {
  pool.query('select * from task', (err, result) => {
    if (err) return next(err)
    res.status(200).json(result.rows)
  })
})

router.post('/', auth, (req, res, next) => {
  const { task } = req.body
  
 
  if (!task || !task.description) {
    return res.status(400).json({ error: 'Task description is required' })
  }

  pool.query(
    'insert into task (description) values ($1) returning *',
    [task.description],
    (err, result) => {
      if (err) return next(err)
      res.status(201).json({ id: result.rows[0].id, description: task.description })
    }
  )
})

router.delete('/:id', auth, (req, res, next) => {
  const { id } = req.params

  pool.query('delete from task where id = $1 returning *', [id], (err, result) => {
    if (err) return next(err)
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' })
    }
    res.status(200).json({ id: parseInt(id) })
  })
})

export default router