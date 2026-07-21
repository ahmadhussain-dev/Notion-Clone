"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { cn } from "@/lib/utils";
import { toast  } from "sonner";
import { useMutation } from "convex/react";
import { ChevronDown,
     ChevronRight,
      LucideIcon,
       Plus ,
        MoreHorizontal,
         Trash} from "lucide-react";
import { DropdownMenu,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,} from "@/components/ui/dropdown-menu";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

interface ItemProps {
    id?: Id<"documents">;
    documentIcon?: string;
    active?: boolean;
    expanded?: boolean;
    isSearch?: boolean;
    isSetting?: boolean;
    level?: number;
    onExpand?: () => void;
    label: string;
    onclick?: () => void;
    icon: LucideIcon;
};

export const Item =  ({
    id,
label,
onclick,
icon: Icon,
active,
documentIcon,
isSetting,
expanded,
level=0,
onExpand,
}: ItemProps) => {

    const create = useMutation(api.documents.create);
    const ChevronIcon = expanded ? ChevronDown : ChevronRight;
    const {user} = useUser();
    const archive = useMutation(api.documents.archive);
   const router = useRouter();
    const onArchive = (event: React.MouseEvent) => {
        event.stopPropagation();
    if( !id ) return;

    const promise = archive({ id })
    .then(() => router.push(`/documents`))

        toast.promise(promise, {
            loading: "Moving to trash...",
            success: "Note movedc to trash!",
            error: (err) => {
                console.error(err);
                return "Failed to archive note."
            },
             });
    };
    const handleExpand = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
) => {
    event.stopPropagation();
    onExpand?.();
};
    const onCreate = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
) => {
    event.stopPropagation();
    const promise = create({ title: "Untitled" , parentDocument: id })
        .then((documentsId) => {
            if(!expanded) {
                onExpand?.();
            }
            router.push(`/documents/${documentsId}`);
        });

        toast.promise(promise, {
            loading: "Creating a new note...",
            success: "New note created!",
            error: "Failed to create a new note."
        });
};
    return ( 
        <div
        onClick={onclick}
        role= "button"
        style={{ paddingLeft: level ? `${(level * 12) + 12}px` : "12px"}}
        className={cn("group min-h-[27px]  text-sm py-1   pr-3 w-full hover:bg-primary/5 flex items-center text-muted-foreground font-medium ",
            active && "bg-primary/5 text-primary"
        )} >
            { !!id && (
                <div role="button"
                className="h-full rounded-sm hover:bg-neutral-300 
                dark:hover:bg-neutral-600 mr-1"
                onClick={handleExpand}>
                    <ChevronIcon className="h-4 w-4 shrink-0 text-muted-foreground/50"/>
                </div>
            )} 
            {documentIcon ? (
                <div className="shrink-0 mr-2 text-[18px]">
                    {documentIcon}
                </div>
            ): ( 
            <Icon
            className="shrink-0 h-[18px]  w-[18px] mr-2 text-muted-foreground"
            />
            )}
            <span className="truncate">
            {label}
            </span>
            
             {isSetting && (
                <kbd className="ml-auto pointer-events-none inline-flex h-5
                select-none items-center gap-2 rounded border-2 bg-muted px-2
                font-mono text-[13px] font-medium text-muted-foreground">
                    <span className="text-sm">⌘ + </span>K
                </kbd>
            )}
            {!!id && (
                <div className="ml-auto items-center flex gap-x-2">
                <DropdownMenu>
                    <DropdownMenuTrigger  onClick={(e) => e.stopPropagation()}>
                        <div className="opacity-0 group-hover:opacity-100 h-full ml-auto
                        rounded-sm hover:bg-neutral-300 dark:hover:bg-neutral-600"
                          role="button">
                            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent 
                    className="w-60 "
                    align="start"
                    side="right"
                    onClick={(e) => e.stopPropagation()}
                    >
                    <DropdownMenuItem onClick={onArchive}>
                        <Trash className="w-4 h-4 mr-2"/>Delete
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <div className="text-xs text-muted-foreground p-2 ">
                        Last edited by: {user?.fullName} 
                    </div>

                  
                    </DropdownMenuContent>
                </DropdownMenu>
                    <div
                    role="button"
                    onClick={onCreate}
                    className=" opacity-0 group-hover:opacity-100
                    h-full ml-auto rounded-sm hover:bg-neutral-300 dark:hover:bg-neutral-600">
                        <Plus className="h-4 w-4 text-muted-foreground" />
                    </div>
                </div>
            )}
        </div>
     );
}
Item.Skeleton = function ItemSkeleton({level}: {level?: number}) {
    return (
        <div style={{paddingLeft: level ? `${(level * 12) + 25}px`: "12px"
         }}
         className="flex gap-x-2 py-[3px] "
         >
            <Skeleton className="h-4 w-4 " />
            <Skeleton className="h-4 w-[30%] " />

        </div>
    )
}
