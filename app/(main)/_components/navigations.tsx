"use client";



import { cn } from "@/lib/utils";
import { Item } from "./item"; // Moved to the top

import { ChevronLeft, MenuIcon, Plus, PlusCircle, Search, Settings, Trash2 } from "lucide-react";
import {  useParams, usePathname, useRouter } from "next/navigation";
import { ElementRef, useEffect, useRef, useState } from "react";
import { useMediaQuery } from "usehooks-ts";
import { UserItem } from "./user-item";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "sonner";
import { DocumentsList } from "./documents-list";
import { useSearch } from "@/hooks/use-search";
import { useSettings } from "@/hooks/use-settings";
import { api } from "@/convex/_generated/api";
import { useMutation } from "convex/react";
import TrashBox from "./trash-box";
import { Navbar } from "./navbar";



export const Navigation = () => {

    const settings = useSettings();

    const search = useSearch();

    const pathname = usePathname();

    const params = useParams();

    const isMobile = useMediaQuery("(max-width: 768px)");

    const create = useMutation(api.documents.create);

    const isResizingRef = useRef(false);
    const router = useRouter();
    const sidebarRef = useRef<ElementRef<"aside">>(null);

    const navRef = useRef<ElementRef<"div">>(null);

    const [isCollapsed, setIsCollapsed] = useState(isMobile);

    const [isResetting, setIsResetting] = useState(false);



    useEffect(() => {

        if (isMobile) {

            collapse();

        } else {

            resetWidth();

        }

        // eslint-disable-next-line react-hooks/exhaustive-deps

    }, [isMobile]);



    useEffect(() => {

        if (isMobile) {

            collapse();

        }

        // eslint-disable-next-line react-hooks/exhaustive-deps

    }, [pathname, isMobile]);



    const mouseHandle = (

        event: React.MouseEvent<HTMLDivElement, MouseEvent>

    ) => {

        event.preventDefault();

        event.stopPropagation();



        isResizingRef.current = true;

        document.addEventListener("mousemove", handleMouseMove);

        document.addEventListener("mouseup", handleMouseUp);

    };



    const handleMouseMove = (e: MouseEvent) => {

        if (!isResizingRef.current) return;



        let newWidth = e.clientX;



        if (newWidth < 240) newWidth = 240;

        if (newWidth > 480) newWidth = 480;



        if (sidebarRef.current && navRef.current) {

            sidebarRef.current.style.width = `${newWidth}px`;

            navRef.current.style.setProperty("left", `${newWidth}px`);

            navRef.current.style.setProperty(

                "width",

                `calc(100% - ${newWidth}px)`

            );

        }

    };



    const handleMouseUp = () => {

        isResizingRef.current = false;

        document.removeEventListener("mousemove", handleMouseMove);

        document.removeEventListener("mouseup", handleMouseUp);

    };



    const resetWidth = () => {

        if (sidebarRef.current && navRef.current) {

            setIsCollapsed(false);

            setIsResetting(true);



            sidebarRef.current.style.width = "240px";

            navRef.current.style.setProperty(

                "width",

                isMobile ? "0" : "calc(100% - 240px)"

            );

            navRef.current.style.setProperty(

                "left",

                isMobile ? "240px" : "240px"

            );

            setTimeout(() => setIsResetting(false), 300);

        }

    };



    const collapse = () => {

        if (sidebarRef.current && navRef.current) {

            setIsCollapsed(true);

            setIsResetting(true);

            sidebarRef.current.style.width = "0";

            navRef.current.style.setProperty("width", "100%");

            navRef.current.style.setProperty("left", "0");

            setTimeout(() => setIsResetting(false), 300);

        }

    };



    const handleCreate = () => {

        const promise = create({ title: "Untitled" })
        .then((documentsId) => router.push(`/documents/${documentsId}`))




        toast.promise(promise, {

            loading: "Creating a new note...",

            success: "New note created!",

            error: "Failed to create a new note."

        });

    };





    return (

        <>

            <aside

                ref={sidebarRef}

                className={cn(

                    "group/sidebar h-full bg-secondary overflow-y-auto relative flex w-60 flex-col z-40",

                    isResetting && "transition-all ease-in-out duration-300",

                    isMobile && "w-0"

                )}

            >

                <div

                    onClick={collapse}

                    role="button"

                    className={cn(

                        "h-6 w-6 text-muted-foreground rounded-sm hover:bg-neutral-300 dark:hover:bg-neutral-600 absolute top-3 right-2 opacity-0 group-hover/sidebar:opacity-100 transition",

                        isMobile && "opacity-100"

                    )}

                >

                    <ChevronLeft className="w-6 h-6" />

                </div>



                <div>

                    <UserItem />

                    <Item

                        label="Settings"

                        icon={Settings}

                        isSearch

                        onclick={settings.onOpen}

                    />



                    <Item

                        label="Search"

                        icon={Search}

                        isSetting

                        onclick={search.onOpen}

                    />

                    <Item

                        onclick={handleCreate}

                        label="New page"

                        icon={PlusCircle}

                    />

                </div>

                <div className="mt-4">

                    <DocumentsList />

                    <Item

                        onclick={handleCreate}

                        icon={Plus}

                        label="Adda Page"

                    />

                    <Popover>

                        <PopoverTrigger className="w-full mt-4">

                            <Item label="Trash" icon={Trash2} />

                        </PopoverTrigger>

                        <PopoverContent

                            className="p-0 w-72"

                            side="bottom"
                            align="start">

                            <TrashBox />



                        </PopoverContent>

                    </Popover>



                </div>



                <div

                    onMouseDown={mouseHandle}

                    onClick={resetWidth}

                    className="opacity-0 group-hover/sidebar:opacity-100 transition cursor-ew-resize absolute h-full w-1 bg-primary/10 right-0 top-0"

                />

            </aside>



         <div
        ref={navRef}
        className={cn(
          "absolute top-0 left-60 z-[99999]",
          isResetting && "transition-all duration-300 ease-in-out",
          isMobile && "left-0 w-full"
        )}
        style={{ width: "calc(100% - 240px)" }}
      >
        {!!params.documentsId ? (
          <Navbar
            isCollapsed={isCollapsed}
            onResetWidth={resetWidth}
          />
        ) : (
          <nav className="bg-transparent px-3 py-2 w-full">
            {isCollapsed && (
              <MenuIcon
                onClick={resetWidth}
                role="button"
                className="h-6 w-6 text-muted-foreground"
              />
            )}
          </nav>
        )}
      </div>

        </>

    );

};
