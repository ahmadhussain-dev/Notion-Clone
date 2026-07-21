"use client";

import { cn } from "@/lib/utils";
import { UploadCloudIcon, XIcon } from "lucide-react";
import * as React from "react";
import { useDropzone, type DropzoneOptions } from "react-dropzone";

const DROPZONE_VARIANTS = {
  base: "relative rounded-md p-4 flex justify-center items-center flex-col cursor-pointer min-h-[150px] min-w-[200px] border-2 border-dashed border-muted-foreground transition-colors duration-200 ease-in-out",
  image: "border-0 p-0 min-h-0 min-w-0 relative bg-muted shadow-md",
  active: "border-primary",
  disabled: "bg-muted/50 border-muted-foreground/50 cursor-default pointer-events-none",
  accept: "border-primary bg-primary/10",
  reject: "border-destructive bg-destructive/10",
};

export interface SingleImageDropzoneProps {
  width?: number | string;
  height?: number | string;
  className?: string;
  // FIX 1: We added value and onChange so your CoverImageModal works perfectly
  value?: File | string;
  onChange?: (file?: File) => void | Promise<void>;
  disabled?: boolean;
  dropzoneOptions?: Omit<DropzoneOptions, "disabled" | "onDrop" | "maxFiles" | "multiple">;
}

const SingleImageDropzone = React.forwardRef<HTMLInputElement, SingleImageDropzoneProps>(
  ({ dropzoneOptions, width, height, value, className, disabled, onChange, ...props }, ref) => {
    
    // Convert the 'value' (File or URL) into a displayable image URL
    const imageUrl = React.useMemo(() => {
      if (typeof value === "string") return value;
      if (value) return URL.createObjectURL(value);
      return null;
    }, [value]);

    const { getRootProps, getInputProps, isFocused, isDragAccept, isDragReject } =
      useDropzone({
        accept: { "image/*": [] },
        multiple: false,
        disabled,
        onDrop: (acceptedFiles) => {
          const file = acceptedFiles[0];
          if (file) {
            void onChange?.(file);
          }
        },
        ...dropzoneOptions,
      });

    const dropZoneClassName = React.useMemo(
      () =>
        cn(
          DROPZONE_VARIANTS.base,
          isFocused && DROPZONE_VARIANTS.active,
          disabled && DROPZONE_VARIANTS.disabled,
          imageUrl && DROPZONE_VARIANTS.image,
          isDragReject && DROPZONE_VARIANTS.reject,
          isDragAccept && DROPZONE_VARIANTS.accept,
          className
        ),
      [isFocused, disabled, imageUrl, isDragAccept, isDragReject, className]
    );

    return (
      <div className="flex flex-col items-center">
        <div
          {...getRootProps({
            className: dropZoneClassName,
            style: {
              width,
              height,
            },
          })}
        >
          <input ref={ref} {...getInputProps()} {...props} />

          {imageUrl ? (
            <img
              className="h-full w-full rounded-md object-contain"
              src={imageUrl}
              alt="uploaded image"
            />
          ) : (
            <div className={cn("flex flex-col items-center justify-center gap-2 text-center text-xs text-muted-foreground", disabled && "opacity-50")}>
              <UploadCloudIcon className="mb-1 h-7 w-7" />
              <div className="font-medium">
                Drag & drop an image or click to select
              </div>
            </div>
          )}

          {/* Remove button */}
          {imageUrl && !disabled && (
            <button
              type="button"
              className="group pointer-events-auto absolute right-1 top-1 z-10 transform rounded-full border border-muted-foreground bg-background p-1 shadow-md transition-all hover:scale-110"
              onClick={(e) => {
                e.stopPropagation();
                void onChange?.(undefined); // Clears the file state
              }}
            >
              <XIcon className="block h-4 w-4 text-muted-foreground" />
            </button>
          )}
        </div>
      </div>
    );
  }
);
SingleImageDropzone.displayName = "SingleImageDropzone";

export { SingleImageDropzone };