"use server"

import { eq } from "drizzle-orm";
import { db } from "..";
import { emailVerification, users } from "../schema";

const checkEmailVarificationToken = async(email:string | null ,paramToken:string | null)=>{
    let token
    try {
        if(email){
             token = await db.query.emailVerification.findFirst({
            where:eq(emailVerification.email,email)
        })
        }
        if(paramToken){
               token = await db.query.emailVerification.findFirst({
            where:eq(emailVerification.token,paramToken)
        })
        }
        return token
    } catch (error) {
        console.log(error);
        
    }
}
export const generateToken = async(email:string)=>{
    const token = crypto.randomUUID()
    const expires =new Date(Date.now()+(30*60*1000))
    const exitingToken= await checkEmailVarificationToken(email,null)
        if(exitingToken){
            await db.delete(emailVerification).where(eq(emailVerification.id,exitingToken.id))
        }
    const verificationToken = await db.insert(emailVerification).values({
        email,
        token,
        expires
    }).returning()

    return verificationToken
}

export const emailConformWithToken =async(token:string)=>{
    const exitingToken = await  checkEmailVarificationToken(null,token)
    if(!exitingToken)return {error: "invalid token"}
    const isexpires = new Date() > new Date(exitingToken.expires)
    if(isexpires)return {error:"request again your token is expire"}
    // const exitingUser = await db.query.users.findFirst({where:eq(users.email,exitingToken.email)})
    // if(!exitingUser)return {error:"user not found"}
    await db.update(users).set({
        emailVerified:new Date(),
        email:exitingToken.email
    }).where(eq(users.email,exitingToken.email))
    
    
    await db.delete(emailVerification).where(eq(emailVerification.id,exitingToken.id))
    return {success:"email verified"}
}