import { auth , googleProvider } from '../config/Firebase'
import {createUserWithEmailAndPassword , signInWithPopup , signOut} from "firebase/auth"
import React, { useState } from 'react'

export default function Auth() {
    const [email , setEmail] = useState("")
    const [password , setPassword] = useState("")

    console.log(auth?.currentUser?.email)
    console.log(auth?.currentUser?.photoURL)

    const signIn = async ()=>{
        try{
            await createUserWithEmailAndPassword(auth , email , password )
        }catch(error){
            console.error(error)
        }
        
    }

    const signInWithGoogle = async ()=>{
        try{
            await signInWithPopup(auth , googleProvider)
        }catch(error){
            console.error(error)
        }
        
    }

    const logOut = async ()=>{
        try{
            await signOut(auth)
        }catch(error){
            console.error(error)
        }
        
    }


  return (
        <div className='flex items-center gap-4'>
            <input onChange={(e)=> setEmail(e.target.value)} className='border-gray-400 border-[1px] outline-none px-2 py-2 rounded-md'  placeholder="Email..."/>
            <input onChange={(e)=> setPassword(e.target.value)} type='password' className='border-gray-400 border-[1px] outline-none px-2 py-2 rounded-md' placeholder="Password..."/>
            <button onClick={signIn} className='cursor-pointer border-gray-400 border-[1px] px-4 py-2 rounded-md'>Sing In</button>
            <button onClick={signInWithGoogle} className='cursor-pointer border-gray-400 border-[1px] px-4 py-2 rounded-md'>Sign In With Google</button>
            <button onClick={logOut} className='cursor-pointer border-gray-400 border-[1px] px-4 py-2 rounded-md'>Logout</button>
        </div>
  )
}
