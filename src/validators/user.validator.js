const { z } = require('zod');


const registerSchema = z.object({
    username: z
        .string({ error: 'Name is required' })
        .trim()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must be at most 100 characters'),

    email: z
        .string({ error: 'Email is required' })
        .trim()
        .email('Please provide a valid email address')
        .toLowerCase()
        .max(250, 'email must be at most 250 characters'),


    password: z
        .string({ error: 'Password is required' })
        .min(8, 'password must be at least 8 characters')
        .max(72, 'password must be at most 72 characters'),

    role: z
        .enum(['customer', 'owner']).default('customer')
})

const loginSchema = z.object({

    email: z
        .string({ error: 'Email is required' })
        .trim()
        .email('Please provide a valid email address')
        .toLowerCase(),

    password: z
        .string({ error: 'Password is required' })
        .min(1, 'password must be at least 1 characters')
})

module.exports = { registerSchema, loginSchema}