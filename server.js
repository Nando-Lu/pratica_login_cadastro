import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import userRoute from './routes/usersRouter.js'
import dotenv from 'dotenv'
import session from 'express-session'
import expressMySQLSession from 'express-mysql-session'

const port = 3005
const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({path: path.resolve(__dirname, './.env')})
const MySQLStore = expressMySQLSession(session)
const options = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD
}
const sessionStore = new MySQLStore(options)

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(session({
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24
    }
}))

app.set('view engine', 'ejs')
app.set('views', './views')

app.use('/assets', express.static(path.join(__dirname, 'assets')))
app.use('/users', userRoute)

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'registro.html'))
})

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'login.html'))
})

app.get('/registro', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'registro.html'))
})

app.listen(port, () => {
    console.log('Executando... ')
})



