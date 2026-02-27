import { NextRequest, NextResponse } from "next/server";
import { verifyUserAuthenticated } from "../../../lib/supabase/verify_user_server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest) {
  try {
    const authRes = await verifyUserAuthenticated();
    if (!authRes?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { artifact } = await req.json();

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE!
    );

    const { data, error } = await supabase
      .from("shared_artifacts")
      .insert({
        user_id: authRes.user.id,
        artifact_snapshot: artifact,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ id: data.id });
  } catch (e) {
    console.error("Share error:", e);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
