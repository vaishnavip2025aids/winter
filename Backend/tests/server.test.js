require('dotenv').config()
const request = require('supertest')
const jwt = require('jsonwebtoken')
const app = require('../server')

describe("JWT authentication", () => {
    //no token
    test("should reject req without token", async () => {
        const res = await request(app).get("/tasks/getTask")
        expect(res.statusCode).toBe(401)
    })

    test("allow request with valid token", async () => {
        const validToken = jwt.sign(
            { id: "123" },
            process.env.JWT_SECRET,
        )
        const res = await request(app).get('tasks/getTask').set('Authorization', `Bearer ${validToken}`)

        except(res.statusCode).toBe(200)
        except(res.body.success).toBe(true)
    })
})