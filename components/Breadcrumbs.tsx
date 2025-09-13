import Link from "next/link";
import type { FolderNode } from "@/lib/data";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface Props {
  path: FolderNode[];
}

export function Breadcrumbs({ path }: Props) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {path.map((folder, index) => (
          <BreadcrumbItem key={folder.id}>
            <BreadcrumbLink asChild>
              <Link href={folder.id === "root" ? "/" : `/folder/${folder.id}`}>
                {folder.name}
              </Link>
            </BreadcrumbLink>
            {index < path.length - 1 && <BreadcrumbSeparator />}
          </BreadcrumbItem>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
