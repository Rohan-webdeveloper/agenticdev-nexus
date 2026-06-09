import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { query } from "../../../lib/db";
import { verifyToken, clearSessionCookie } from "../../../lib/auth";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get("session_token")?.value;

    // 1. Check if the session cookie exists
    if (!sessionToken) {
      return NextResponse.json(
        { authenticated: false, error: "No active session token identified." },
        { status: 401 }
      );
    }

    // 2. Verify and decode token payloads
    const payload = verifyToken(sessionToken);
    if (!payload || !payload.userId) {
      // Clear compromised/expired cookies
      await clearSessionCookie();
      return NextResponse.json(
        { authenticated: false, error: "Session token is invalid or has expired." },
        { status: 401 }
      );
    }

    // 3. Fetch user attributes from database
    const userResult = await query(
      "SELECT id, email, display_name, organization_id, allocated_budget, spent_budget FROM users WHERE id = $1 LIMIT 1",
      [payload.userId]
    );

    if (userResult.rowCount === 0) {
      await clearSessionCookie();
      return NextResponse.json(
        { authenticated: false, error: "User profile no longer exists in system." },
        { status: 401 }
      );
    }

    const user = userResult.rows[0];

    // 4. Return authorized profile session
    return NextResponse.json({
      authenticated: true,
      user: {
        id: user.id,
        email: user.email,
        displayName: user.display_name,
        organizationId: user.organization_id,
        allocatedBudget: parseFloat(user.allocated_budget),
        spentBudget: parseFloat(user.spent_budget)
      }
    });

  } catch (error: any) {
    console.error("[API SESSION CRASH]", error);
    return NextResponse.json(
      { authenticated: false, error: `Internal session check exception: ${error.message || error}` },
      { status: 500 }
    );
  }
}
