import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { encryptSecret } from "@/lib/crypto";

export const runtime = "nodejs";

const ALLOWED_PROVIDERS = [
  "openai",
  "google",
  "groq",
  "mistral",
  "openrouter",
] as const;

type Provider = (typeof ALLOWED_PROVIDERS)[number];

async function getAuthenticatedUser() {
  const { userId } = await auth();
  return userId;
}

// Return configured provider metadata only.
// Never return encrypted or plaintext credentials.
export async function GET() {
  try {
    const userId = await getAuthenticatedUser();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("provider_credentials")
      .select("provider, key_hint, updated_at")
      .eq("user_id", userId);

    if (error) {
      console.error("Credential metadata query failed:", error.message);
      return NextResponse.json(
        { error: "Could not load credentials." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      credentials: data ?? [],
    });
  } catch (error) {
    console.error("Credentials GET failed:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

// Save or replace one provider key.
export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUser();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const provider = body.provider as Provider;
    const secret =
      typeof body.secret === "string" ? body.secret.trim() : "";

    if (!ALLOWED_PROVIDERS.includes(provider)) {
      return NextResponse.json(
        { error: "Unsupported provider." },
        { status: 400 }
      );
    }

    if (!secret || secret.length > 10000) {
      return NextResponse.json(
        { error: "A valid API key is required." },
        { status: 400 }
      );
    }

    const encrypted = encryptSecret(secret);

    const { error } = await supabaseAdmin
      .from("provider_credentials")
      .upsert(
        {
          user_id: userId,
          provider,
          encrypted_secret: encrypted.encryptedSecret,
          encryption_iv: encrypted.encryptionIv,
          encryption_auth_tag: encrypted.encryptionAuthTag,
          key_hint: secret.slice(-4),
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "user_id,provider",
        }
      );

    if (error) {
      console.error("Credential save failed:", error.message);
      return NextResponse.json(
        { error: "Could not save this API key." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      provider,
      keyHint: secret.slice(-4),
    });
  } catch (error) {
    console.error("Credentials POST failed:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}

// Delete one provider key.
export async function DELETE(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUser();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const provider = request.nextUrl.searchParams.get("provider");

    if (
      !provider ||
      !ALLOWED_PROVIDERS.includes(provider as Provider)
    ) {
      return NextResponse.json(
        { error: "Unsupported provider." },
        { status: 400 }
      );
    }

    const { error } = await supabaseAdmin
      .from("provider_credentials")
      .delete()
      .eq("user_id", userId)
      .eq("provider", provider);

    if (error) {
      console.error("Credential deletion failed:", error.message);
      return NextResponse.json(
        { error: "Could not delete credential." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Credentials DELETE failed:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}