"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";

const DocumentsPage = () => {
    const {user} = useUser();
    const router = useRouter();
    
    const create = useMutation(api.documents.create);

    const onCreate = () => {
        const promise = create({ title: "Untitled" })
        .then((documentsId) => router.push(`/documents/${documentsId}`))
        toast.promise(promise, {
            loading: "Creating a new note...",
            success: "New note created!",
            error: "Failed to create a new note."
        })
    }
    return ( 
        <div className="h-full flex flex-col items-center justify-center">
            <Image 
            src="/emptylight.svg" 
            height="300"
            width="300"
            alt="Empty"
            className="dark:hidden"/>
             <Image 
            src="/emptydark.svg" 
            height="300"
            width="300"
            alt="Empty"
            className=" hidden dark:block"/>
            <h2 className="text-2xl font-medium">Welcome to {user?.firstName}&apos;s Notion</h2>
        <Button
        onClick={onCreate}
        >Create a Note
            <PlusCircle className="h-4 w-4 mr-2"/>
        </Button>
            </div>
     );
}
 
export default DocumentsPage;