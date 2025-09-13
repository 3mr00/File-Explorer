import Link from "next/link";
import type { FolderNode, FileNode } from "@/lib/data";
import { FileIcon } from "./FileIcon";
import { Folder } from "lucide-react";

export function NodeList({ nodes }: { nodes: Array<FolderNode | FileNode> }) {
  if (!nodes || !nodes.length) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500">This folder is empty.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {nodes.map((node) => {
        if (node.type === "folder") {
          return (
            <li key={node.id}>
              <Link
                href={`/folder/${node.id}`}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Folder className="h-5 w-5 text-blue-500" />
                <span className="font-medium text-gray-800">{node.name}</span>
              </Link>
            </li>
          );
        }
        return (
          <li key={node.id}>
            <a
              href={node.path}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <FileIcon filename={node.name} />
              <span className="font-medium text-gray-800">{node.name}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
