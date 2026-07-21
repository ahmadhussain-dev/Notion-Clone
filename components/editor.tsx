"use client";

import { PartialBlock } from "@blocknote/core";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine"; // Changed from @blocknote/react
import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css"; // Changed from @blocknote/react/style.css
import { useTheme } from "next-themes";
import { useEdgeStore } from "@/lib/edgestore";
interface EditorPageProps {
  onChange: (value: string) => void;
  initialContent?: string;
  editable?: boolean;
}

const Editor = ({
  onChange,
  initialContent,
  editable = true,
}: EditorPageProps) => {
  const { resolvedTheme } = useTheme();
  const {edgestore} = useEdgeStore();

  const handleUpload = async(file: File) => {
    const res = await edgestore.publicFiles.upload({
        file
    });
    return res.url;
  }

  const editor = useCreateBlockNote({
    initialContent: initialContent
      ? (JSON.parse(initialContent) as PartialBlock[])
      : undefined,
      uploadFile: handleUpload
  });

  return (
    <div>
      <BlockNoteView
        editor={editor}
        editable={editable}
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        onChange={() => {
          // editor.document holds the current state of the editor blocks
          onChange(JSON.stringify(editor.document, null, 2));
        }}
      />
    </div>
  );
};

export default Editor;