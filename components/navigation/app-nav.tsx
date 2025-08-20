"use server"
import NavLogo from './nav-logo'
import UserButton from './user-button'
import { auth } from '@/server/auth'

const Nav = async ()=> {
  const session = await auth()
  
  return (
   <nav className='flex justify-between px-5 py-5 items-center mb-10'>
    <NavLogo/>
    <UserButton user={session?.user}/>
   </nav>
  )
}

export default Nav