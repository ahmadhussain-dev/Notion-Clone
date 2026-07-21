"use client";
import { useScrollTop } from "@/hooks/use-scroll-top";
import { SignInButton, UserButton } from "@clerk/nextjs";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/spinners";
import Link from "next/link";

import { Logo } from "./_components/logo";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { useConvexAuth } from "convex/react";

export  const NavBar = () => {
    const {isAuthenticated,isLoading} = useConvexAuth();
    const scrolled = useScrollTop();
  return (
    <div className={cn(
        "z-50 bg-background fixed top-0 flex items-center w-full p-6 ",
        scrolled && "border-b shadow-sm"
    )}>
        <Logo />
        <div className="md:ml-auto md:justify-end justify-between
        w-full flex items-center gap-x-2 ">
            {isLoading && (
                <Spinner />
            )}
            {!isAuthenticated && !isLoading && (
                <>
                <SignInButton mode="modal">
                      <Button variant="ghost" size="sm">Log in</Button>
                  </SignInButton>
                  
                  <SignInButton mode="modal">
                      <Button size="sm">Get Notion Free</Button>
                  </SignInButton>
                </>
            )}
            {isAuthenticated && !isLoading && (
                <>
                <Button variant="ghost" size="sm">
                    <Link href="/documents">Enter Notion</Link>
                    </Button>
                    <UserButton 
                    afterSwitchSessionUrl="/" />
                </>
            )}
            <ModeToggle />
        </div>
        </div>
  )
}

