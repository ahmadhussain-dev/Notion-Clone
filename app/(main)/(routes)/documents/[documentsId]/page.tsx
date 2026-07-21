"use client";

import { useParams } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { Toolbar } from "@/components/toolbar";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import Cover from "@/components/cover";
import { Skeleton } from "@/components/ui/skeleton";
import Editor from "@/components/editor";
const DocumentIdPage = () => {
 const Editor = useMemo(() => dynamic(() => import("@/components/editor"),
{ ssr: false }), []);

   const params = useParams();
  const documentId = params.documentsId as Id<"documents">;
   const update = useMutation(api.documents.update);
  const document = useQuery(
    api.documents.getById, 
    documentId ? { documentId } : "skip"
  );

  const onChange = (content: string) => {
    update({
      id: params.documentsId as Id<"documents">,
      content,
    });

  };
 
 

  if (document === undefined) {
    return (
      <div >
        <Cover.Skeleton />
        <div className="md:max-w-3xl lg:max-w-4xl mx-auto mt-6">
          <div className="space-y-4 pl-8 pt-4">
            <Skeleton className="h-14 w-[50%]" />
             <Skeleton className="h-4 w-[70%]" />
              <Skeleton className="h-4 w-[40%]" />
               <Skeleton className="h-4 w-[60%]" />

          </div>
        </div>
      </div>
    );
  }

  if (document === null) {
    return <div>Not found</div>;
  }
       
    return ( 
        <div className="pb-20">
          <Cover  url={document.coverImage} />
<div className="md:max-w-3xl lg:max-w-4xl mt-3 mx-auto">
      <Toolbar initialData={document} /> 
      <Editor onChange ={onChange}
      initialContent = {document.content} />
</div>
        </div>
     );
}
 
export default DocumentIdPage;