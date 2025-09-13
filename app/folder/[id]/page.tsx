import { findFolderPath } from "@/lib/data";
import { NodeList } from "@/components/NodeList";
import { CreateItemDialog } from "@/components/CreateItemDialog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { notFound } from "next/navigation";

interface Props {
  params: { id: string };
}

export default function FolderPage({ params }: Props) {
  const path = findFolderPath(params.id);

  if (!path) {
    return notFound();
  }
  const folder = path[path.length - 1];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Breadcrumbs path={path} />
        <CreateItemDialog parentId={folder.id} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{folder.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <NodeList nodes={folder.children} />
        </CardContent>
      </Card>
    </div>
  );
}
