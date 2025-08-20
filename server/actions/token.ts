"use server"

import { eq } from "drizzle-orm";
import { db } from "..";
import { emailVerification } from "../schema";

const checkEmailVarificationToken = async(email:string)=>{
    try {
        const token = await db.query.emailVerification.findFirst({
            where:eq(emailVerification.email,email)
        })
        return token
    } catch (error) {
        console.log(error);
        
    }
}
export const generateToken = async(email:string)=>{
    const token = crypto.randomUUID()
    const expires =new Date(Date.now()+(30*60*1000))
    const exitingToken= await checkEmailVarificationToken(email)
        if(exitingToken){
            await db.delete(emailVerification).where(eq(emailVerification.id,exitingToken.id))
        }
    const verificationToken = await db.insert(emailVerification).values({
        email,
        token,
        expires
    })

    return verificationToken
}