// lib/data.ts

export type FileNode = {
  id: string;
  name: string;
  type: "file";
  path: string; // URL path to the file in /public
};

export type FolderNode = {
  id: string;
  name: string;
  type: "folder";
  children: Array<FolderNode | FileNode>;
};

// --- Singleton In-Memory Store for Development ---

// This trick prevents the in-memory data from being reset on every hot-reload
// in a Next.js development environment. In production, this runs only once.

// 1. Define the shape of our global store.
interface GlobalStore {
  root: FolderNode;
  recentFiles: FileNode[];
}

// 2. Attach the store to the globalThis object.
const globalWithStore = globalThis as typeof globalThis & {
  _store?: GlobalStore;
};

// 3. The function to initialize and get the store.
function getStore(): GlobalStore {
  if (!globalWithStore._store) {
    console.log("Initializing in-memory store for the first time.");
    globalWithStore._store = {
      root: {
        id: "root",
        name: "My Files",
        type: "folder",
        children: [
          { id: "folder-1", name: "Folder 1", type: "folder", children: [] },
          { id: "folder-2", name: "Folder 2", type: "folder", children: [] },
        ],
      },
      recentFiles: [],
    };
  }
  return globalWithStore._store;
}

const store = getStore();

// 4. Export the data from the persistent store.
export const root: FolderNode = store.root;
export let recentFiles: FileNode[] = store.recentFiles;

// --- Utility Functions (Unchanged, but now operate on the persistent store) ---

export function findNodeById(
  id: string,
  node: FolderNode = root
): FolderNode | FileNode | null {
  if (node.id === id) return node;
  if (node.type === "folder") {
    for (const child of node.children) {
      if (child.type === "folder") {
        const result = findNodeById(id, child);
        if (result) return result;
      } else {
        if (child.id === id) return child;
      }
    }
  }
  return null;
}

export function findFolderPath(
  id: string,
  node: FolderNode = root,
  path: FolderNode[] = []
): FolderNode[] | null {
  path.push(node);
  if (node.id === id) {
    return path;
  }

  if (node.type === "folder") {
    for (const child of node.children) {
      if (child.type === "folder") {
        const result = findFolderPath(id, child, [...path]);
        if (result) return result;
      }
    }
  }
  return null;
}

export function addRecentFile(file: FileNode) {
  // Update the store's recentFiles directly.
  store.recentFiles = store.recentFiles.filter((f) => f.id !== file.id);
  store.recentFiles.unshift(file);
  if (store.recentFiles.length > 10) {
    store.recentFiles.pop();
  }
  // Also update the exported variable for any modules that have already imported it.
  recentFiles = store.recentFiles;
}
