import { eq } from 'drizzle-orm'
import { db } from '../db/index.js'
import { UsersTable } from '../models/user.model.js'
import { hashPasswordWithSalt } from '../utils/hash.js'

export async function getUserByEmail(email) {
    const [existingUser] = await db
        .select({
            id: UsersTable.id,
            firstname: UsersTable.firstname,
            lastname: UsersTable.lastname,
            email: UsersTable.email,
            salt: UsersTable.salt,
            password: UsersTable.password
        })
        .from(UsersTable)
        .where(eq(UsersTable.email, email))

    return existingUser
}
export async function createUser({ firstname, lastname, email, password }) {
    const { salt, password: hashedPassword } = hashPasswordWithSalt(password)

    const [user] = await db
        .insert(UsersTable)
        .values({
            firstname,
            lastname,
            email,
            salt,
            password: hashedPassword
        })
        .returning({ id: UsersTable.id })

    return user
}