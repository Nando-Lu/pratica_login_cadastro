import express from 'express'
import usersController from '../controllers/usersController.js'
const {createUser, getUser, showProfile} = usersController
const router = express.Router()
const app = express()

// Register Router
router.post('/registro', createUser)

// Login Router
router.post('/login', getUser)

// Profile Router
router.get('/profile', showProfile)

export default router


