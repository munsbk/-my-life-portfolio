import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const achievements = await db
      .collection("achievements")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(achievements);
  } catch (error) {
    console.error("GET /api/achievements error:", error);

    return NextResponse.json(
      { message: "Failed to fetch achievements" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.title?.trim()) {
      return NextResponse.json(
        { message: "Achievement title is required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const achievement = {
      title: body.title.trim(),
      category: body.category || "",
      date: body.date || "",
      description: body.description || "",
      image: body.image || "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection("achievements").insertOne(achievement);

    return NextResponse.json(
      {
        success: true,
        insertedId: result.insertedId,
        achievement,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/achievements error:", error);

    return NextResponse.json(
      { message: "Failed to create achievement" },
      { status: 500 }
    );
  }
}