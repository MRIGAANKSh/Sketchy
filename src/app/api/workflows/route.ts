
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

// GET: Fetch current user's workflow history
export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("workflows")
      .select("id, name, created_at, updated_at")
      .eq("user_id", userId)
      .order("updated_at", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ workflows: data });
  } catch (error) {
    console.error("Workflow history error:", error);

    return NextResponse.json(
      { error: "Failed to fetch workflows" },
      { status: 500 }
    );
  }
}

// POST: Save a new workflow
export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const name =
      typeof body.name === "string" && body.name.trim()
        ? body.name.trim()
        : "Untitled Workflow";

    const workflow = body.workflow_json;

    if (
      !workflow ||
      typeof workflow !== "object" ||
      !Array.isArray(workflow.nodes) ||
      !Array.isArray(workflow.edges)
    ) {
      return NextResponse.json(
        { error: "Invalid workflow JSON" },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("workflows")
      .insert({
        user_id: userId,
        name,
        workflow_json: workflow,
      })
      .select("id, name, created_at, updated_at")
      .single();

    if (error) throw error;

    return NextResponse.json(
      { message: "Workflow saved successfully", workflow: data },
      { status: 201 }
    );
  } catch (error) {
    console.error("Workflow save error:", error);

    return NextResponse.json(
      { error: "Failed to save workflow" },
      { status: 500 }
    );
  }
}
