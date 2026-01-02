import express from 'express'

const routes = express.Router()

routes.get('/', (req, res) => {
    res.json({message: "Get all movies"})
})

routes.post('/', (req, res) => {
    res.json({message: "Post a new movie"})
})

routes.put('/:id', (req, res) => {
    const id = req.params.id
    res.json({message: `Update a movie with id ${id}`})
})

routes.delete('/:id', (req, res) => {
    const id = req.params.id
    res.json({message: `Delete a movie with id ${id}`})
})

export default routes