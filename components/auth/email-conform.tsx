"use client"

import { emailConformWithToken } from "@/server/actions/token"
import { useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import AuthForm from "./auth-form"
import { cn } from "@/lib/utils"
function EmailConform() {
    const token = useSearchParams().get("token")
    const router = useRouter()
    const [error,setError] = useState<string | null>(null)
    const [success,setSuccess] = useState<string | null>(null)
//this function only run when it is render
    const handleConformEmail=useCallback(()=>{
      if(!token){
        setError("invalid token")
        return
      }
      emailConformWithToken(token).then((res)=>{
        if(res.success){
          setSuccess(res.success)
          router.push("/auth/login")
        }
        if(res.error){
          setError(res.error)
        }
      }).catch((error)=>console.log(error))
    },[])

    useEffect(()=>{
      handleConformEmail()
    },[])

  return (
    <div className="sm:w-6/12 mx-auto flex justify-center">
      <AuthForm formTitle="conform email"
              footerLabel="let's login"
              footerHerf="/auth/login"
              showProvider={false}
              content={null}>
                <p className={cn("text-2xl font-bold text-center text-green-600" ,error && "text-red-600")}>{!success && !error ? "Conforming email..." : success ? success : error}</p>
                </AuthForm>
    </div>
  )
}

export default EmailConform