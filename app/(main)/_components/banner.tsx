"use client";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { useRouter } from "next/navigation";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";
import { ConfirmModal } from "@/components/modals/confirm-modal";
import { Button } from "@/components/ui/button";
interface BannerProps {
    documentId: Id<"documents">;
};

export const Banner = ({
    documentId
}: BannerProps) => {
    const router = useRouter();
    const remove = useMutation(api.documents.remove);
    const restore = useMutation(api.documents.restored);

    const onRemove = () => {
        const promise = remove({ id:documentId }); 
        toast.promise(promise, {
            loading: "Deleting note...",
            success: "Note deleted!",
            error: "Failed to delete note."
        });

        router.push("/documents")
    };

     const onRestore = () => {
        const promise = restore({id:documentId});
        toast.promise(promise, {
            loading: "Restoring note...",
            success: "Note restored!",
            error: "Failed to restore note."
        });
    };




    return ( 
        <div className="w-full bg-rose-500 text-center text-sm
         p-2 text-white flex items-center gap-x-2 
         justify-around">
            <p>
                This page is in the Trash.
            </p>
            <Button onClick={onRestore}
            size="sm"
            className=" border-white bg-transparent hover:bg-primary/5
            text-white hover:text-white p-1 px-2 h-auto font-normal"
            variant="secondary"
            >
                Restore Page
            </Button>
             
             
             <ConfirmModal onConfirm={onRemove} >
           
           <Button
        size="sm"
        className=" border-white bg-transparent hover:bg-primary/5
        text-white hover:text-white p-1 px-2 h-auto font-normal"
        variant="secondary" >
            
                Delete forever
                </Button>
            </ConfirmModal>
            
        </div>
     );
}
 
