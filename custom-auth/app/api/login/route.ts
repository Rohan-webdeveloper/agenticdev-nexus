import { NextResponse } from "next/server";
import { query } from "../../../lib/db";
import { comparePassword, signToken, setSessionCookie } from "../../../lib/auth";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // 1. Basic Server-side Input Checks
    if (!email || !password) {
      return NextResponse.json(
        { error: "Please enter your email and password." },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();

    // 2. Query user record from PostgreSQL
    const userResult = await query(
      "SELECT * FROM users WHERE email = $1 LIMIT 1",
      [cleanEmail]
    );

    if (userResult.rowCount === 0) {
      // Use generic error response to mitigate email enumeration attacks
      return NextResponse.json(
        { error: "Invalid corporate credentials." },
        { status: 401 }
      );
    }

    const user = userResult.rows[0];

    // 3. Verify the password match
    const isMatch = comparePassword(password, user.password_hash);
    if (!isMatch) {
      return NextResponse.json(
        { error: "Invalid corporate credentials." },
        { status: 401 }
      );
    }

    // 4. Generate secure JWT token payload
    const token = signToken({
      userId: user.id,
      email: user.email,
      org: user.organization_id
    });

    // 5. Write HttpOnly cookie securely
    await setSessionCookie(token);

    // 6. Return verified profile metadata
    return NextResponse.json({
      success: true,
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
    console.error("[API LOGIN CRASH]", error);
    return NextResponse.json(
      { error: `Internal logging system exception: ${error.message || error}` },
      { status: 500 }
    );
  }
}
