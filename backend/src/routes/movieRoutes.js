import express from 'express'
import { 
    getMovies, 
    createMovie,
    updateMovie,
    deleteMovie,
} from '../controllers/moviesConroller.js'

const routes = express.Router()

routes.get('/', getMovies)

routes.post('/', createMovie)

routes.put('/:id', updateMovie)

routes.delete('/:id', deleteMovie)

export default routes