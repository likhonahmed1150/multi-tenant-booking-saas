const request = require('supertest');
const app = require('../src/app');

describe('Test for app and error middleware', () => {
    it('should return 200 for healthy server ', async () => {

        const res = await request(app).get("/api/check")

        expect(res.statusCode).toBe(200)
        expect(res.body.success).toBe(true)
        expect(res.body.message).toContain('server is healthy')
    })

    it('should return 404 for bad request', async () => {
        const res = await request (app).get('/api/cheek')

        expect(res.statusCode).toBe(404)
        expect(res.body.success).toBe(false)
        expect(res.body.message).toContain('not found')
    })
})