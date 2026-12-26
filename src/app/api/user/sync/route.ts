
import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export async function POST() {
  try {
    // Get authenticated Clerk user
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Fetch user details from Clerk
    const clerk = await clerkClient();
    const user = await clerk.users.getUser(userId);

    const email =
      user.emailAddresses.find(
        (item) => item.id === user.primaryEmailAddressId
      )?.emailAddress ?? null;

    const fullName =
      [user.firstName, user.lastName]
        .filter(Boolean)
        .join(" ") || null;

    // Save or update profile in Supabase
    const { data, error } = await supabaseAdmin
      .from("user_profiles")
      .upsert(
        {
          clerk_user_id: userId,
          email,
          full_name: fullName,
          avatar_url: user.imageUrl ?? null,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "clerk_user_id",
        }
      )
      .select()
      .single();

    if (error) {
      console.error("Supabase profile sync error:", error);

      return NextResponse.json(
        { error: "Failed to sync user profile" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "User profile synced successfully",
      profile: data,
    });
  } catch (error) {
    console.error("User profile sync error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
