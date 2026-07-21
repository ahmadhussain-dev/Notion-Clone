"use client";
import { Spinner } from "@/components/spinners";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useConvexAuth } from "convex/react";
import { ArrowRight } from "lucide-react";
import { SignInButton } from "@clerk/nextjs";
export const Heading = () => {
    const {isAuthenticated,isLoading} = useConvexAuth();

    return(

<div className="max-w-3xl  space-y-4">
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold">
            Your Ideas, Documents, & Plans. Unified. Welcome to <span className="underline">Notion</span>
        </h1>
        <h3 className="text-base sm:text-xl md:text-2xl font-medium">
            Notion is the connected workspace where <br />
            better, faster workspace happens.
        </h3>
        {isLoading && (
            <div className="w-full flex items-center justify-center">
            <Spinner size="lg" />
            </div>
        )}
        {isAuthenticated && !isLoading && ( 
        <Button>
            <Link href="/documents">Enter Notion</Link>
           <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
        )}
        {!isAuthenticated && !isLoading && (
            <SignInButton mode="modal">
                <Button>
                    Get Join Free <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
            </SignInButton>
        )}

    </div>
)
}