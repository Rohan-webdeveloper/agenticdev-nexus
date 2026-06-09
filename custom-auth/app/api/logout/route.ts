import { NextResponse } from "next/server";
import { clearSessionCookie } from "../../../lib/auth";

export async function POST() {
  try {
    // Clear session cookies
    await clearSessionCookie();
    
    return NextResponse.json({
      success: true,
      message: "Gateway session terminated successfully."
    });
  } catch (error: any) {
    console.error("[API LOGOUT CRASH]", error);
    return NextResponse.json(
      { error: "Failed to terminate session." },
      { status: 500 }
    );
  }
}
