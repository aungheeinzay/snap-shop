"use client"


import { signOut } from 'next-auth/react'
import { Button } from '../ui/button'
import Link from 'next/link'
import { LogIn } from 'lucide-react'

interface UserButtonProps {
  user: {
    name?: string | null
    email?: string | null
    image?: string | Blob | null
  } | undefined
}


function UserButton({user} : UserButtonProps) {
  return (
    <div className='flex gap-3'>
    <h1 className='text-black'>{user?.email}</h1>
    {
        user ? <Button onClick={()=>signOut()} variant={"destructive"} className='cursor-pointer'>logout</Button> :
        <Button asChild>
            <Link className='cursor-pointer' href={"/auth/login"}><span><LogIn/></span> login</Link>
        </Button>
    }
    </div>
    
  )
}

export default UserButton