import express from 'express'
import userRouter from './routes/user.routes.js'
import urlRouter from './routes/url.routes.js'
import { authenticationMiddleware } from './middleware/auth.middleware.js'
const app = express()
const PORT = process.env.PORT ?? 8000
app.use(express.json())
app.use(authenticationMiddleware)

app.get('/', (req, res) => {
    return res.json({ message: " Server is running on the Server" })
})
app.use(urlRouter)
app.use('/user' , userRouter)

app.listen(PORT, () => {
    console.log(`Server is running on the PORT http://localhost:${PORT}`)
})