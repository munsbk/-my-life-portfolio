import { NextResponse } from "next/server";

let resumeData = {
  fileName: "",
  fileUrl: "",
  uploadedAt: "",
};

export async function GET() {
  return NextResponse.json(resumeData);
}

export async function POST(req: Request) {
  const body = await req.json();

  resumeData = body;

  return NextResponse.json({
    success: true,
  });
}

export async function DELETE() {
  resumeData = {
    fileName: "",
    fileUrl: "",
    uploadedAt: "",
  };

  return NextResponse.json({
    success: true,
  });
}