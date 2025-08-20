"use client"
import AuthForm from '@/components/auth/auth-form'
import React from 'react'
import { useForm,SubmitHandler } from 'react-hook-form'
import {z} from "zod"
import { registerSchema } from '@/types/register-schema'
import {zodResolver} from "@hookform/resolvers/zod"
import { Form,FormField,
  FormItem,
  FormControl,FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useAction } from "next-safe-action/hooks";
import { register } from '@/server/actions/register-action'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

function Register() {
  const form = useForm<z.infer<typeof registerSchema>>({
    resolver:zodResolver(registerSchema),
    defaultValues:{
      name:"",
      email:"",
      password:""
    }
  })

  const {execute,isPending,status,result} = useAction(register,{
    onSuccess({data}){
      form.reset()
      toast.success(data.message,{
        action:{
        label:"open gmail",
        onClick:()=>{window.open("https://mail.google.com/mail/u/0/#inbox", "_blank")}
      }})
    }
  })
  const onSubmit:SubmitHandler<z.infer<typeof registerSchema>>=(data)=>{
    execute(data)
  }
  return (
   <div className='mx-auto sm:w-6/12 flex justify-center'>
     <AuthForm 
    formTitle='register account'
    footerHerf='/auth/login'
    footerLabel='login'
    showProvider={true}
    content="register"
    >
      <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="enter your name" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input placeholder="enter your email" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
          )}
        />
          <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Input type='password' placeholder="enter some password" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending} className={cn('w-full cursor-pointer',isPending===true && 'opacity-10') }>register</Button>
      </form>
    </Form>

    </AuthForm>
   </div>
  )
}

export default Register