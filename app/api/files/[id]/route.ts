import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { findNodeById, addRecentFile } from "@/lib/data";
import type { FolderNode, FileNode } from "@/lib/data";
import { writeFile, mkdir } from "fs/promises";
import { join, basename } from "path";

export const runtime = "nodejs";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const parent = findNodeById(params.id);

    if (!parent || parent.type !== "folder" || !file) {
      return NextResponse.json(
        { error: "Invalid request: missing parent folder or file" },
        { status: 400 }
      );
    }

    const safeName = basename(file.name.replace(/[^a-zA-Z0-9._-]/g, "_"));
    if (!safeName) {
      return NextResponse.json({ error: "Invalid file name" }, { status: 400 });
    }

    const publicDir = join(process.cwd(), "public");
    const filePath = join(publicDir, safeName);
    const fileUrlPath = `/${safeName}`;

    await mkdir(publicDir, { recursive: true });
    const bytes = await file.arrayBuffer();
    await writeFile(filePath, Buffer.from(bytes));

    const newFile: FileNode = {
      id: `file-${Date.now()}`,
      name: safeName,
      type: "file",
      path: fileUrlPath,
    };

    (parent as FolderNode).children.push(newFile);
    (parent as FolderNode).children.sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    addRecentFile(newFile);

    revalidatePath("/");
    revalidatePath(`/folder/${params.id}`);
    revalidatePath("/recent");

    return NextResponse.json({ success: true, file: newFile });
  } catch (err) {
    console.error("Failed to create file:", err);
    return NextResponse.json(
      { error: "Failed to create file" },
      { status: 500 }
    );
  }
}
