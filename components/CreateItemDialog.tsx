"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FolderPlus, FilePlus } from "lucide-react";

interface Props {
  parentId: string;
}

export function CreateItemDialog({ parentId }: Props) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"folder" | "file">("folder");
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      setName("");
      setFile(null);
    }
    setOpen(isOpen);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let endpoint = "";
    let body: BodyInit;
    let successMessage = "";

    if (mode === "folder") {
      if (!name.trim()) {
        toast.error("Folder name cannot be empty.");
        return;
      }
      endpoint = `/api/folders/${parentId}`;
      body = JSON.stringify({ name: name.trim() });
      successMessage = "Folder created successfully.";
    } else {
      if (!file) {
        toast.error("Please select a file to upload.");
        return;
      }
      endpoint = `/api/files/${parentId}`;
      const formData = new FormData();
      formData.append("file", file);
      body = formData;
      successMessage = "File uploaded successfully.";
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        ...(mode === "folder" && {
          headers: { "Content-Type": "application/json" },
        }),
        body,
      });

      if (!res.ok) {
        const { error } = await res.json();
        throw new Error(error || "Something went wrong.");
      }

      toast.success(successMessage);

      router.refresh();
      handleOpenChange(false);
    } catch (error: any) {
      toast.error("Operation Failed", error.message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>Create New</Button>
      </DialogTrigger>
      <DialogContent className="max-w-[425px] rounded-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create New</DialogTitle>
            <DialogDescription>
              Choose whether to create a new folder or upload a file.
            </DialogDescription>
          </DialogHeader>

          <div className="my-4 flex gap-4">
            <Button
              type="button"
              variant={mode === "folder" ? "default" : "outline"}
              onClick={() => setMode("folder")}
              className="w-full"
            >
              <FolderPlus className="mr-2 h-4 w-4" /> New Folder
            </Button>
            <Button
              type="button"
              variant={mode === "file" ? "default" : "outline"}
              onClick={() => setMode("file")}
              className="w-full"
            >
              <FilePlus className="mr-2 h-4 w-4" /> Upload File
            </Button>
          </div>

          <div className="grid gap-4 py-4">
            {mode === "folder" ? (
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="col-span-3"
                  placeholder="e.g. 'Project Alpha'"
                  autoFocus
                />
              </div>
            ) : (
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="file" className="text-right">
                  File
                </Label>
                <Input
                  id="file"
                  type="file"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="col-span-3"
                />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button type="submit">Create</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
