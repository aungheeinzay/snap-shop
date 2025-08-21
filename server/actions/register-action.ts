"use server"
import { registerSchema } from "@/types/register-schema"
import { actionClient } from "./safe-action"
import bcrypt from "bcrypt"
import { db } from "..";
import { eq } from "drizzle-orm";
import { users } from "../schema";
import { generateToken } from "./token";
import { sendEmail } from "./email";



export const register = actionClient
  .inputSchema(registerSchema)
  .action(async ({ parsedInput: { name,email, password } }) => {
    console.log("register",name,email,password);
    const hashPassword = await bcrypt.hash(password,10)
    
    const exitingUser =await db.query.users.findFirst({where:eq(users.email,email)})
    if(exitingUser){
      if(!exitingUser.emailVerified){
        const verificationToken =await generateToken(email)
        await sendEmail(email,verificationToken[0].token,name)
        return {message:"email verification resent"}
      }
      return {message:"email already exit"}
    }
    await db.insert(users).values({
      name,
      email,
      password:hashPassword
    })
    const verificationToken =await generateToken(email)
    await sendEmail(email,verificationToken[0].token,name)
    return {message:"email verification sent"}
  });