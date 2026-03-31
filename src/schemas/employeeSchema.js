import * as z from "zod"; 
 
export const employeeSchema = z.object({ 
  name: z.string().min(3, "Name must ateast be 3 characters"),
  mobileNumber: z.string().regex(/^\d{10}$/,"Mobile number must exactly be 10 digits"),
  age: z.number({invalid_type_error: "Age must be a number"}).gt(18,"Age must be greater than 18"),
  gender: z.enum(["Male","Female","Others"],{
    errorMap: () => ({message: "Select a gender"})
  }),
  skills: z.array(z.string()).min(1,"Select atleast one skill").default([])
});