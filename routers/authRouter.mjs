import express from 'express'
const router = express.Router()

import { login } from './../controllers/loginController.mjs'

router.get('/login', login)

export default router
