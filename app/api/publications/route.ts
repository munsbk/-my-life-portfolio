import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export const runtime = "nodejs";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const publications = await db
      .collection("publications")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(publications);
  } catch (error) {
    console.error("GET /api/publications error:", error);

    return NextResponse.json(
      { message: "Failed to fetch publications" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.title?.trim()) {
      return NextResponse.json(
        { message: "Publication title is required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const publication = {
      title: body.title.trim(),
      journal: body.journal || "",
      year: body.year || "",
      description: body.description || "",
      link: body.link || "",
      type: body.type || "Journal",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection("publications").insertOne(publication);

    return NextResponse.json(
      {
        success: true,
        insertedId: result.insertedId,
        publication,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/publications error:", error);

    return NextResponse.json(
      { message: "Failed to create publication" },
      { status: 500 }
    );
  }
}