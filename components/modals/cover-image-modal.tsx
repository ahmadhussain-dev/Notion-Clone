"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader
} from "@/components/ui/dialog";
import { useCoverImage } from "@/hooks/use-cover-image";
import { SingleImageDropzone } from "../upload/single-image";
import { useState } from "react";

import { api } from "@/convex/_generated/api";
import { useEdgeStore } from "@/lib/edgestore";
import { useMutation } from "convex/react";
import { useParams } from "next/navigation";
import { Id } from "@/convex/_generated/dataModel";

export const CoverImageModal = () => {
    const coverImage = useCoverImage();
    const update = useMutation(api.documents.update);
    const params = useParams();
    
    const [file, setFile] = useState<File>();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { edgestore } = useEdgeStore();
    
    const onClose = () => {
        setFile(undefined);
        setIsSubmitting(false);
        coverImage.onClose();
    }

    // FIX 1: Renamed from 'onChange' to 'onUpload' to prevent naming collisions
    // FIX 2: Renamed parameter to 'fileToUpload' so it doesn't conflict with your 'file' state
    const onUpload = async (fileToUpload?: File) => {
        if (fileToUpload) {
            setIsSubmitting(true);
            setFile(fileToUpload);
            
            const res = await edgestore.publicFiles.upload({
                file: fileToUpload,
                options: {
                    replaceTargetUrl: coverImage.url
                }
            });
            

            await update({
                id: params.documentsId as Id<"documents">,
                coverImage: res.url
            });
            
            onClose();
        }
    }

    return (
        <Dialog open={coverImage.isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <h2 className="text-center text-lg font-semibold">
                        Cover Image
                    </h2>
                </DialogHeader>
                <SingleImageDropzone
                    className="w-full outline-none"
                    disabled={isSubmitting}
                    value={file} 
                    onChange={onUpload} // FIX 3: Now cleanly passes the renamed function
                />
            </DialogContent>
        </Dialog>
    )
}