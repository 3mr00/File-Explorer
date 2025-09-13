import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { findNodeById } from "@/lib/data";
import type { FolderNode } from "@/lib/data";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { name } = await req.json();
    const parent = findNodeById(params.id);

    if (
      !parent ||
      parent.type !== "folder" ||
      typeof name !== "string" ||
      !name.trim()
    ) {
      return NextResponse.json(
        { error: "Invalid request: Invalid name or parent folder not found." },
        { status: 400 }
      );
    }

    const newFolder: FolderNode = {
      id: `folder-${Date.now()}`,
      name: name.trim(),
      type: "folder",
      children: [],
    };

    (parent as FolderNode).children.push(newFolder);
    (parent as FolderNode).children.sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    revalidatePath("/");
    revalidatePath(`/folder/${params.id}`);

    return NextResponse.json({ success: true, folder: newFolder });
  } catch (error) {
    console.error("Failed to create folder:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
