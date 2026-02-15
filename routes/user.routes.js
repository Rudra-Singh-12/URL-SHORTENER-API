import express from 'express'
import { signupPostRequestBodySchema, loginPostRequestBodySchema } from '../validation/request.validation.js'
import { getUserByEmail } from '../services/user.service.js'
import { hashPasswordWithSalt } from '../utils/hash.js'
import { createUserToken } from '../utils/token.js'


const router = express.Router()

router.post('/signup', async (req, res) => {
    const validationResult = await signupPostRequestBodySchema.safeParseAsync(req.body)

    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error.format() })
    }

    const { firstname, lastname, email, password } = validationResult.data

    const existingUser = await getUserByEmail(email)

    if (existingUser)
        return res
            .status(400)
            .json({ error: `User with ${email} already exits` })

    const user = await createUser({
        firstname,
        lastname,
        email,
        password
    })

    return res.status(201).json({ data: { userId: user.id } })
})

router.post('/login', async (req, res) => {
    const validationResult = await loginPostRequestBodySchema.safeParseAsync(req.body)

    if (validationResult.error) {
        return res.status(400).json({ error: validationResult.error })
    }

    const { email, password } = validationResult.data

    const user = await getUserByEmail(email)

    if (!user) {
        return res
            .status(404)
            .json({ error: `User with this ${email} does not exists` })
    }
    const {password: hashedPassword } = hashPasswordWithSalt(password , user.salt)
    
    if(user.password != hashedPassword){
        return res.status(400).json({Error : "Invalid Password"})
    }
    const token =  await createUserToken({id : user.id})

    return res.status(200).json({Message : `User successfully login : ${token}`})
})

export default router