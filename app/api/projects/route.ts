import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export const runtime = "nodejs";

type ProjectBody = {
  title?: string;
  slug?: string;
  description?: string;
  status?: string;
  tech?: string;
  image?: string;
  overview?: string;
  problem?: string;
  solution?: string;
  features?: string;
  githubUrl?: string;
  liveUrl?: string;
};

const makeSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const projects = await db
      .collection("projects")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(projects);
  } catch (error) {
    console.error("GET /api/projects error:", error);

    return NextResponse.json(
      { message: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body: ProjectBody = await request.json();

    if (!body.title?.trim()) {
      return NextResponse.json(
        { message: "Project title is required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const slug = body.slug?.trim() || makeSlug(body.title);

    const existingProject = await db.collection("projects").findOne({ slug });

    if (existingProject) {
      return NextResponse.json(
        { message: "A project with this slug already exists" },
        { status: 409 }
      );
    }

    const project = {
      title: body.title.trim(),
      slug,
      description: body.description || "",
      status: body.status || "",
      tech: body.tech || "",
      image: body.image || "",
      overview: body.overview || "",
      problem: body.problem || "",
      solution: body.solution || "",
      features: body.features || "",
      githubUrl: body.githubUrl || "",
      liveUrl: body.liveUrl || "",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection("projects").insertOne(project);

    return NextResponse.json(
      {
        success: true,
        insertedId: result.insertedId,
        project,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/projects error:", error);

    return NextResponse.json(
      { message: "Failed to create project" },
      { status: 500 }
    );
  }
}