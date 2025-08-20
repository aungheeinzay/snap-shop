import Link from 'next/link'
import logo from "../../public/logo.png"
import Image from 'next/image'

function NavLogo() {
  return (
    <Link href={"/"} className='text-3xl font-bold text-primary bg-black items-center'>
        <Image src={logo} alt='logo' width={150} height={150} className='absolute -top-2'/></Link>
  )
}

export default NavLogo