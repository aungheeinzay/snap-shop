import React from "react"

type authFormProps={
    children:React.ReactNode
    formTitle:string
    showProvider:boolean
    footerLabel:string
    footerHerf:string,
    content:"login" | "register" | null
}


 import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from "next/link"
import ProviderLogin from "./provider-login"
import { cn } from "@/lib/utils"


function AuthForm({children,formTitle,showProvider,footerLabel,footerHerf,content}:authFormProps) {
   

  return (
   <div className="w-full flex">
    <div className={cn("col-span-1 w-full bg-amber-500 rounded-l-xl",content===null && "rounded-r-xl")}>
       <Card className="w-full ">
      <CardHeader>
        <CardTitle>{formTitle}</CardTitle>
        <CardAction>
          <Button variant="link" asChild><Link href={footerHerf}>{footerLabel}</Link></Button>
        </CardAction>
      </CardHeader>
      <CardContent>
       {children}
      </CardContent>
      <CardFooter className="flex-col gap-2">
        
        {showProvider && <ProviderLogin/>}
      </CardFooter>
    </Card>
    </div>
    <div className={cn("col-span-1 bg-amber-500 w-full h-full rounded-r-xl flex items-center", !content && "hidden")}>
      {content==="register" && <div className="px-2">
<h2 className="font-bold text-4xl">Create Your Account 🚀</h2> <p className="text-white">Join our community and unlock all features.
   Start your journey with us today — it only takes a minute to sign up.</p></div> 
       }
       {
        content ==="login" && <div className="px-2">
<h2 className="font-bold text-4xl">Welcome Back 👋</h2>
<p className="text-white">Log in to continue where you left off.</p>
<p className="text-white">Access your dashboard, manage your tasks, and stay connected with your progress — all in one place.</p>
</div>
       }
    </div>
   </div>
  )
}

export default AuthForm