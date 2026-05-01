import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing PDF file." }, { status: 400 });
  }

  if (file.type !== "application/pdf") {
    return NextResponse.json({ error: "Only PDF files are supported in the MVP." }, { status: 400 });
  }

  return NextResponse.json({
    status: "queued",
    fileName: file.name,
    message: "Upload route is ready. Next step: persist the file and parse pages."
  });
}
