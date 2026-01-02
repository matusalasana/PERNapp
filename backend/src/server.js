import express from 'express'
import movieRoutes from './routes/movieRoutes.js'

const PORT = process.env.PORT || 5000

const app = express()

// API Routes
app.use('/movies', movieRoutes)
app.use(express.json())


app.get('/api/movies', (req, res) => {
    res.send('Hello from backend')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})