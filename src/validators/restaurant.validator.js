const { z } = require('zod');


// Resurant ID to update /// 
const paramIDschema = z.object({
    id: z
        .coerce.number()
        .int()
        .positive(),
})

// CREATE SCHEMA/ Type  /// 
const createrestaurantSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2)
        .max(100),
    address: z
        .string()
        .trim()
        .min(5)
        .max(255),
    phone: z
        .string()
        .trim()
        .min(6)
        .max(30)
});


const updaterestaurantSchema = createrestaurantSchema.partial();  // যেকোনো একটা হলেই চলবে /// 

module.exports = {
    createrestaurantSchema, updaterestaurantSchema, paramIDschema
}
