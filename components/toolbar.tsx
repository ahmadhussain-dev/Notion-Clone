"use client";

import { ElementRef, useRef, useState } from "react";
import { useMutation } from "convex/react";
import TextareaAutosize from "react-textarea-autosize";
import { ImageIcon, Smile, X } from "lucide-react";
import { useCoverImage } from "@/hooks/use-cover-image";
import { Doc } from "@/convex/_generated/dataModel";
import { IconPicker } from "./icon-picker";
import { Button, buttonVariants } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";

interface ToolbarProps {
  initialData: Doc<"documents">;
  preview?: boolean;
}

export const Toolbar = ({ initialData, preview }: ToolbarProps) => {
  const inputRef = useRef<ElementRef<"textarea">>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(initialData.title);
  const update = useMutation(api.documents.update);
  const removeIcon = useMutation(api.documents.removeIcon);
  const coverImage = useCoverImage();
  const enableInput = () => {
    if (preview) return;
    setIsEditing(true);
    setTimeout(() => {
      setValue(initialData.title);
      inputRef?.current?.focus();
    }, 0);
  };

  const disableInput = () => setIsEditing(false);
  
  const onInput = (value: string) => {
    setValue(value);
    update({
      id: initialData._id,
      title: value || "Untitled"
    });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      disableInput();
    }
  };

  const onIconSelect = (icon: string) => {
    update({
        id: initialData._id,
        icon,
    });

  };
const onRemoveIcon = () => {
    removeIcon({
          id: initialData._id
    })
}


  return (
    <div className="pl-[20px] group relative mb-10">
      {/* 1. Action Buttons (Add Icon / Add Cover) placed above the title */}
      <div className="flex items-center gap-x-1 py-4">
        {!initialData.icon && !preview && (
          <IconPicker onChange={onIconSelect}>
            <div
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className: "text-muted-foreground text-xs cursor-pointer",
              })}
            >
              <Smile className="h-4 w-4 mr-2" />
              Add icon
            </div>
          </IconPicker>
        )}
        
        {!initialData.coverImage && !preview && (
          <Button
            className="text-muted-foreground text-xs"
            onClick={coverImage.onOpen}
            variant="outline"
            size="sm"
          >
            <ImageIcon className="h-4 w-4 mr-2" />
            Add cover
          </Button>
        )}
      </div>

      <div className="flex items-center gap-x-4">
        
        {!!initialData.icon && !preview && (
          <div className="relative group/icon flex items-center justify-center">
            <IconPicker onChange={onIconSelect}>
              <p className="text-6xl hover:opacity-75 transition cursor-pointer">
                {initialData.icon}
              </p>
            </IconPicker>
            <div
              onClick={onRemoveIcon}
              className="absolute -top-2 -right-2 rounded-full opacity-0 group-hover/icon:opacity-100 transition text-muted-foreground text-xs flex items-center justify-center p-1.5 cursor-pointer border bg-background hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              <X className="h-4 w-4" />
            </div>
          </div>
        )}

        {/* Preview Icon */}
        {!!initialData.icon && preview && (
          <p className="text-6xl">{initialData.icon}</p>
        )}

      {isEditing && !preview ? (
        <TextareaAutosize
          ref={inputRef}
          onBlur={disableInput}
          onKeyDown={onKeyDown}
          value={value}
          onChange={(e) => onInput(e.target.value)}
          className="text-5xl bg-transparent font-bold break-words outline-none text-[#3F3F3F] dark:text-[#CFCFCF] resize-none flex-1"
        />
      ) : (
        <div
          onClick={enableInput}
          /* FIX 1: Changed wrap-break-word to break-words */
          className=" text-5xl font-bold break-words outline-none text-[#3F3F3F] dark:text-[#CFCFCF] flex-1"
        >
          {initialData.title}
        </div>
      )}
    </div>
    </div>
  );
};