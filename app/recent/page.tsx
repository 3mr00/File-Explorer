"use client";

import { useEffect, useState } from "react";
import type { FileNode } from "@/lib/data";
import { NodeList } from "@/components/NodeList";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function RecentPage() {
  const [recentFiles, setRecentFiles] = useState<FileNode[] | null>(null);

  useEffect(() => {
    async function fetchRecent() {
      const res = await fetch("/api/recent");
      const data = await res.json();
      setRecentFiles(data);
    }
    fetchRecent();
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Recent Files</h1>
      <Card>
        <CardHeader>
          <CardTitle>Recently Added</CardTitle>
        </CardHeader>
        <CardContent>
          {recentFiles ? (
            <NodeList nodes={recentFiles} />
          ) : (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
