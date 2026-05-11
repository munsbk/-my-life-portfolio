import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const content = await db.collection("about_content").findOne({
      type: "about",
    });

    return NextResponse.json(content || null);
  } catch (error) {
    console.error("GET /api/about-content error:", error);

    return NextResponse.json(
      { message: "Failed to fetch about content" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const content = {
      type: "about",
      journey: body.journey || "",
      education: Array.isArray(body.education) ? body.education : [],
      researchInterests: Array.isArray(body.researchInterests)
        ? body.researchInterests
        : [],
      workExperience: Array.isArray(body.workExperience)
        ? body.workExperience
        : [],
      careerGoal: body.careerGoal || "",
      updatedAt: new Date(),
    };

    await db.collection("about_content").updateOne(
      { type: "about" },
      {
        $set: content,
        $setOnInsert: {
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );

    return NextResponse.json({
      success: true,
      content,
    });
  } catch (error) {
    console.error("POST /api/about-content error:", error);

    return NextResponse.json(
      { message: "Failed to save about content" },
      { status: 500 }
    );
  }
}