"use client"
import AuthForm from '@/components/auth/auth-form'
import React from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import {z} from "zod"
import { loginSchema } from '@/types/login-schema'
import {zodResolver} from "@hookform/resolvers/zod"
import { Form,FormField,
  FormItem,FormLabel,
  FormControl,FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useAction } from 'next-safe-action/hooks'
import { login } from '@/server/actions/login-action'
function Login() {
  
  const form = useForm<z.infer<typeof loginSchema>>({
    resolver:zodResolver(loginSchema)
  })
const {execute,isPending,status,reset}  = useAction(login)
  const onSubmit:SubmitHandler<z.infer<typeof loginSchema>>=(data)=>{
    execute(data)
  }
  return (
    <div className='mx-auto sm:w-6/12 flex justify-center'>
        <AuthForm 
    formTitle='Login to your account'
    footerLabel='register'
    footerHerf='/auth/register'
    showProvider={true}
    content='login'
    > 
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
                <Input type='password' placeholder="enter your password" {...field} />
              </FormControl>
              
              <FormMessage />
            </FormItem>
          )}
        />
        <Button className='' asChild variant={"link"}><Link href={"/forget"}>forget password</Link></Button>
        <Button type="submit" className='w-full cursor-pointer'>login</Button>
      </form>
    </Form>

    </AuthForm>
    </div>
  )
}

export default Login