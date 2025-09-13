import { NextResponse } from "next/server";
import { recentFiles } from "@/lib/data";

export async function GET() {
  return NextResponse.json(recentFiles);
}
