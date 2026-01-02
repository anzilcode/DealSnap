"use client"

import React, { useState } from 'react'
import { Button } from './ui/button'
import {LogIn,LogOut} from "lucide-react"
import AuthModal from './AuthModal'
import { signOut } from '@/app/actions'

const AuthButton = ({user}) => {

    const [showAuthModal,setShowAuthModal] = useState(false)

    if (user) {
        return (
          <form action={signOut}>
            <Button 
              variant="ghost" 
              size="sm" 
              type="submit" 
              className="gap-2 text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </form>
        );
      }

  return (
    <>
       <Button 
            onClick={()=>setShowAuthModal(true)}
            variant="default"
            size="sm"
            className="gap-2 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300"
       >
            <LogIn className="w-4 h-4" /> 
            Get Started
          </Button>
          <AuthModal
                onClose={() => setShowAuthModal(false)}
                isOpen={showAuthModal}
          />
    </>
  )
}

export default AuthButton