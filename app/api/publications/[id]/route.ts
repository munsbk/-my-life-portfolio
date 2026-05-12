import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid publication ID" },
        { status: 400 }
      );
    }

    const body = await req.json();

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const result = await db.collection("publications").updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          title: body.title || "",
          journal: body.journal || "",
          year: body.year || "",
          description: body.description || "",
          link: body.link || "",
          type: body.type || "Journal",
          updatedAt: new Date(),
        },
      }
    );

    return NextResponse.json({
      success: true,
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    console.error("PUT /api/publications/[id] error:", error);

    return NextResponse.json(
      { message: "Failed to update publication" },
      { status: 500 }
    );
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid publication ID" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const result = await db.collection("publications").deleteOne({
      _id: new ObjectId(id),
    });

    return NextResponse.json({
      success: true,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error("DELETE /api/publications/[id] error:", error);

    return NextResponse.json(
      { message: "Failed to delete publication" },
      { status: 500 }
    );
  }
}