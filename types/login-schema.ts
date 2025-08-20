import * as z from "zod"
const specialChar=["!","@","#","$","%","^","&","*"]
export const loginSchema = z.object({
    // username:z.string().min(3,{
    //     message:"user name is too short"
    // }).max(20,{message:"user name is too long"}),
    email:z.string().email({message:"invalid email"}),
    password:z.string().min(6,{message:"password is too short"}),
    code:z.string().optional()
})