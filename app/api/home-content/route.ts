import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const content = await db.collection("home_content").findOne({
      type: "home",
    });

    return NextResponse.json(content || null);
  } catch (error) {
    console.error("GET /api/home-content error:", error);

    return NextResponse.json(
      { message: "Failed to fetch home content" },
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
      type: "home",
      title: body.title || "",
      subtitle: body.subtitle || "",
      description: body.description || "",
      image: body.image || "",
      updatedAt: new Date(),
    };

    await db.collection("home_content").updateOne(
      { type: "home" },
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
    console.error("POST /api/home-content error:", error);

    return NextResponse.json(
      { message: "Failed to save home content" },
      { status: 500 }
    );
  }
}