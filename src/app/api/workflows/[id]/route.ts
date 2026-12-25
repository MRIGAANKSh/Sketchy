
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

type Context = {
  params: Promise<{ id: string }>;
};

// GET: Fetch one workflow
export async function GET(
  _request: NextRequest,
  { params }: Context
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const { data, error } = await supabaseAdmin
      .from("workflows")
      .select("*")
      .eq("id", id)
      .eq("user_id", userId)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: "Workflow not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ workflow: data });
  } catch (error) {
    console.error("Workflow fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch workflow" },
      { status: 500 }
    );
  }
}

// PUT: Update existing workflow
export async function PUT(
  request: NextRequest,
  { params }: Context
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const updates: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };

    if (typeof body.name === "string" && body.name.trim()) {
      updates.name = body.name.trim();
    }

    if (body.workflow_json !== undefined) {
      const graph = body.workflow_json;

      if (
        !graph ||
        typeof graph !== "object" ||
        !Array.isArray(graph.nodes) ||
        !Array.isArray(graph.edges)
      ) {
        return NextResponse.json(
          { error: "Invalid workflow JSON" },
          { status: 400 }
        );
      }

      updates.workflow_json = graph;
    }

    const { data, error } = await supabaseAdmin
      .from("workflows")
      .update(updates)
      .eq("id", id)
      .eq("user_id", userId)
      .select("id, name, created_at, updated_at")
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return NextResponse.json(
        { error: "Workflow not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Workflow updated successfully",
      workflow: data,
    });
  } catch (error) {
    console.error("Workflow update error:", error);
    return NextResponse.json(
      { error: "Failed to update workflow" },
      { status: 500 }
    );
  }
}

// DELETE: Delete workflow
export async function DELETE(
  _request: NextRequest,
  { params }: Context
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const { data, error } = await supabaseAdmin
      .from("workflows")
      .delete()
      .eq("id", id)
      .eq("user_id", userId)
      .select("id")
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      return NextResponse.json(
        { error: "Workflow not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Workflow deleted successfully" });
  } catch (error) {
    console.error("Workflow delete error:", error);
    return NextResponse.json(
      { error: "Failed to delete workflow" },
      { status: 500 }
    );
  }
}
