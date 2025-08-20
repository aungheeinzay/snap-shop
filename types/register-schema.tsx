import * as z from "zod";
const specialChar=["!","@","#","$","%","^","&","*"]

export const registerSchema = z.object({
    name:z.string({message:"username is required"}).min(3,{message:"username is too short "})
    .max(20,{message:"username is too long"}),
    email:z.string({message:"email is required"}).email({message:"invalid email" }),
    password:z.string({message:"password is requied"}).min(6,{message:"password is weak"
    }).max(20,{message:"password is too long"}).refine((val)=>specialChar.some((s)=>val.includes(s)),{
        message:"at least one special char"
    })
})