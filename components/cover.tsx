"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useMutation } from "convex/react";
import { ImageIcon, X } from "lucide-react";
import { api } from "@/convex/_generated/api";
import { useCoverImage } from "@/hooks/use-cover-image";
import { useParams } from "next/navigation";
import { Id } from "@/convex/_generated/dataModel";
import { useEdgeStore } from "@/lib/edgestore";
import { Skeleton } from "./ui/skeleton";
interface CoverImageProps {
    url?: string;
    preview?: boolean;
}
const Cover = ({
    url,
    preview,
}: CoverImageProps) => {
    const {edgestore} = useEdgeStore();
    const removeCoverImage = useMutation(api.documents.removeCoverImage);
    const coverImage = useCoverImage();
    const params = useParams();
    const onRemove = async () => {
        if (url) {
      await  edgestore.publicFiles.delete({
           url:  url
        })
        }
        removeCoverImage({
            id: params.documentsId as Id<"documents">
        })
    }

    return ( 
        <div className={cn(
            "relative w-full h-[55vh] group",
        !url && "h-[12vh] ",
        url && "bg-muted")}>
           {!!url && (
            <Image src={url}
            fill
            alt="Cover"
            className="object-cover"
             />
           )}
           {url && !preview && (
            <div className="opacity-100 group-hover:opacity-100 absolute
            bottom-5 right-5 items-center gap-x-3 ">
                <Button
                onClick={() => coverImage.onReplace(url)}
                className="text-muted-foreground m-0.5 text-xs"
                size="xs"
                variant="ghost"
                > <ImageIcon className="h-3 w-3 mr-1" />
                            Change Cover
                </Button>

                <Button
                onClick={onRemove}
                className="text-muted-foreground m-0.5 text-xs"
                size="xs"
                variant="ghost"
                > <X className="h-3 w-3 mr-1" />
                            Remove
                </Button>

            </div>
           ) }
        </div>
     );
}

Cover.Skeleton = function CoverSkeleton() {
    return (
        <Skeleton className="w-full h-[12vh]" />
    )

}
 
export default Cover;