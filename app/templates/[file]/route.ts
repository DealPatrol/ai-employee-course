import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { templateFiles } from "@/content/course.config";
import { isEnrolled } from "@/lib/access";

/**
 * Paid template downloads. The files live in content/templates (not public/),
 * so only a browser with a valid access cookie can download them. Everyone
 * else is sent to the price section on the sales page.
 */
const TEMPLATE_DIR = path.join(process.cwd(), "content", "templates");

const contentTypes: Record<string, string> = {
  ".md": "text/markdown; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
};

export async function GET(request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const entry = templateFiles.find((item) => item.file === file);
  if (!entry) {
    return new NextResponse("Not found", { status: 404 });
  }

  if (!(await isEnrolled())) {
    const target = new URL("/learn", request.url);
    target.searchParams.set("locked", "templates");
    return NextResponse.redirect(target, 307);
  }

  try {
    const body = await fs.readFile(path.join(TEMPLATE_DIR, entry.file), "utf8");
    return new NextResponse(body, {
      headers: {
        "content-type": contentTypes[path.extname(entry.file)] ?? "application/octet-stream",
        "content-disposition": `attachment; filename="${entry.file}"`,
        "cache-control": "private, no-store",
        "x-robots-tag": "noindex",
      },
    });
  } catch {
    return new NextResponse("Template file is missing from this deployment.", { status: 500 });
  }
}
