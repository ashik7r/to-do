/*
Expected env vars:

	IP (optional, uses localhost as default)
	PORT (optional, uses 5000 as default)
	SESSION_SECRET (optional for development, required for production)

Use "npm run dev" to start the server in development mode
Use "npm run start" to start the server in production mode
*/

import express from 'express'
const app = express()
import session from 'express-session'
import crypto from 'crypto'

// check node environment
const isProduction = process.env.NODE_ENV === 'production'

// session configuration
const sessionSecret = process.env.SESSION_SECRET || (!isProduction && 'dev_only_secret')

if (!sessionSecret) {
	throw new Error('SESSION_SECRET env var is required for production')
}

app.use(session({
	name: 'to-do-5.0-sid',
	genid: (request) => crypto.randomBytes(32).toString('base64url'),
	// to use default "uid-safe" lib, just comment the genid option
	secret: sessionSecret,
	resave: false,
	rolling: true,
	saveUninitialized: false,
	cookie: {
		maxAge: 3 * 24 * 60 * 60 * 1000,
		secure: isProduction,
		httpOnly: isProduction
	}
}))

import authRouter from './routers/authRouter.mjs'

app.use('/auth', authRouter)


const ip = process.env.IP || app.locals.ip || 'localhost'
const port = process.env.PORT || app.locals.port || 5000
app.listen(port, ip, (error) => {
	if (error) {
		console.error('Server error: ', error.stack)
	} else {
		console.log(`Express server is running at ${ip}:${port}`)
	}
})
