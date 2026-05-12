import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const resume = await db.collection("resume").findOne({
      key: "main-resume",
    });

    return NextResponse.json(resume || {});
  } catch (error) {
    console.error("GET /api/resume error:", error);

    return NextResponse.json(
      { message: "Failed to fetch resume" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.fileUrl) {
      return NextResponse.json(
        { message: "Resume file URL is required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const resumeData = {
      key: "main-resume",
      fileName: body.fileName || "",
      fileUrl: body.fileUrl || "",
      uploadedAt: body.uploadedAt || new Date().toLocaleDateString(),
      updatedAt: new Date(),
    };

    await db.collection("resume").updateOne(
      { key: "main-resume" },
      {
        $set: resumeData,
      },
      {
        upsert: true,
      }
    );

    return NextResponse.json({
      success: true,
      resume: resumeData,
    });
  } catch (error) {
    console.error("POST /api/resume error:", error);

    return NextResponse.json(
      { message: "Failed to save resume" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    await db.collection("resume").deleteOne({
      key: "main-resume",
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("DELETE /api/resume error:", error);

    return NextResponse.json(
      { message: "Failed to delete resume" },
      { status: 500 }
    );
  }
}