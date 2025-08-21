"use server"

import emailConformTemplate from "@/components/email-template"
import { baseUrl } from "@/lib/getbaseUrl"
import {Resend} from "resend"

const url = baseUrl()
const resend = new Resend(process.env.RESEND_API_KEY)
export const sendEmail = async(email:string,token:string,name:string)=>{
    console.log("email url is here",url);
    
    const conformLink = `${url}/conform-email?token=${token}`
    const { data, error } = await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: email,
    subject: 'conform it is your email',
    react: emailConformTemplate({
        conformEmailLink:conformLink,
        name
    })
  });

  if (error) {
    console.log(error);
    
  }
}

