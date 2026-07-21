"use client";

import EmojiPicker, {Theme} from "emoji-picker-react";
import { useTheme } from "next-themes";
import { Popover,
    PopoverContent, 
    PopoverTrigger 
 } from "@/components/ui/popover";

 interface IconPicketProps {
    onChange: (icon: string) => void;
    children: React.ReactNode;
    asChild?: boolean;
 };

 export const IconPicker = ({
    onChange,children, asChild
 }: IconPicketProps) => {
    const {resolvedTheme} = useTheme();
const currentTheme = (resolvedTheme || "light") as keyof typeof themeMap;
const themeMap = {
    "dark": Theme.DARK,
    "light": Theme.LIGHT
};
const theme = themeMap[currentTheme] || Theme.LIGHT;


    return (
        <Popover>
            <PopoverTrigger>
            {children}
            </PopoverTrigger>
            <PopoverContent className="p-0 w-full border-none shadow-none">
                <EmojiPicker 
                height={350}
                theme={theme}
                onEmojiClick={(data) => onChange(data.emoji)}
                />
            </PopoverContent>
        </Popover>



    );

 };