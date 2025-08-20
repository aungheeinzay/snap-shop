"use client"

import React from 'react';
import { Button } from '../ui/button';
import { FcGoogle } from "react-icons/fc";
import { VscGithubInverted } from "react-icons/vsc";
import { signIn } from "next-auth/react"


const ProviderLogin = () => {


    return (
        <div className='w-full flex flex-col gap-5'>
            <Button className='w-full' variant={"outline"}
            onClick={()=>signIn("google",{
                redirectTo:"/"
            })}><span>login with google</span> <FcGoogle/></Button>
            <Button className='w-full' variant={"outline"}
            onClick={()=>signIn("github",{
                redirectTo:"/"
            })}><span>login with github</span> <VscGithubInverted/></Button>
        </div>
    );
}

export default ProviderLogin;
