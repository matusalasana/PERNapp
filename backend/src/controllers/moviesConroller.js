
export const getMovies = (req, res) => {
    res.json({message: "Get all movies"})
}

export const createMovie = (req, res) => {
    res.json({message: "Post a new movie"})
}

export const updateMovie = (req, res) => {
    const id = req.params.id
    res.json({message: `Update a movie with id ${id}`})
}

export const deleteMovie = (req, res) => {
    const id = req.params.id
    res.json({message: `Delete a movie with id ${id}`})
}

export default {
    getMovies,
    createMovie,
    updateMovie,
    deleteMovie,
}