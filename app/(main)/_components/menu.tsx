"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { MoreHorizontal, Trash } from "lucide-react";
import { toast } from "sonner";

// 1. Import buttonVariants instead of the Button component
import { buttonVariants } from "@/components/ui/button";
import { Id } from "@/convex/_generated/dataModel";
import { 
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { useUser } from "@clerk/nextjs";
import { api } from "@/convex/_generated/api";
import { Skeleton } from "@/components/ui/skeleton";

interface MenuProps {
    documentId: Id<"documents">;
}

const Menu = ({ documentId }: MenuProps) => {
    const router = useRouter();
    const { user } = useUser();
    const archive = useMutation(api.documents.archive);
    
    const onArchive = () => {
        const promise = archive({ id: documentId });

        toast.promise(promise, {
            loading: "Moving to trash...",
            success: "Note moved to trash!",
            error: "Failed to archive note."
        });
        
        router.push("/documents");
    };

    return ( 
        <DropdownMenu>
            {/* 
              SAFE FIX: Apply buttonVariants directly to the Trigger. 
              No <Button> inside, no asChild needed!
            */}
            <DropdownMenuTrigger 
                className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
                <MoreHorizontal className="h-4 w-4" />
            </DropdownMenuTrigger>
            
            <DropdownMenuContent
                className="w-60"
                align="end"
                alignOffset={8}
            >
                <DropdownMenuItem onClick={onArchive}>
                    <Trash className="h-4 w-4 mr-2" />Delete
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <div className="text-xs text-muted-foreground p-2">
                    Last edited by: {user?.fullName}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

Menu.Skeleton = function MenuSkeleton() {
    return (
        <Skeleton className="h-10 w-10 " />
    );
};

export default Menu;