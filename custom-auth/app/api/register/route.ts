import { NextResponse } from "next/server";
import { query } from "../../../lib/db";
import { hashPassword, signToken, setSessionCookie } from "../../../lib/auth";

export async function POST(request: Request) {
  try {
    const { email, password, name, org } = await request.json();

    // 1. Basic Server-side Validations
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Invalid business email address structure." },
        { status: 400 }
      );
    }

    if (!password || password.length < 8) {
      return NextResponse.json(
        { error: "Security enforcement: Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    if (!name || name.trim().length < 3) {
      return NextResponse.json(
        { error: "Display name must be at least 3 characters." },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();
    const cleanOrg = org ? org.trim() : "NEXUS-CORP-9";

    // 2. Check if user already exists in PostgreSQL
    const existingUser = await query(
      "SELECT id FROM users WHERE email = $1 LIMIT 1",
      [cleanEmail]
    );

    if (existingUser.rowCount && existingUser.rowCount > 0) {
      return NextResponse.json(
        { error: "Account provision conflict: A user already exists with this email." },
        { status: 409 }
      );
    }

    // 3. Hash the password securely
    const passwordHash = hashPassword(password);

    // 4. Insert the new user into the database
    const insertResult = await query(
      `INSERT INTO users (email, password_hash, display_name, organization_id, allocated_budget, spent_budget)
       VALUES ($1, $2, $3, $4, 50.00, 34.20)
       RETURNING id, email, display_name, organization_id, allocated_budget, spent_budget`,
      [cleanEmail, passwordHash, name.trim(), cleanOrg]
    );

    const newUser = insertResult.rows[0];

    // 5. Generate secure JWT token payload
    const token = signToken({
      userId: newUser.id,
      email: newUser.email,
      org: newUser.organization_id
    });

    // 6. Write HttpOnly cookie securely
    await setSessionCookie(token);

    // 7. Return user record metadata (omitting credentials)
    return NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        email: newUser.email,
        displayName: newUser.display_name,
        organizationId: newUser.organization_id,
        allocatedBudget: parseFloat(newUser.allocated_budget),
        spentBudget: parseFloat(newUser.spent_budget)
      }
    });

  } catch (error: any) {
    console.error("[API REGISTER CRASH]", error);
    return NextResponse.json(
      { error: `Internal registry server exception: ${error.message || error}` },
      { status: 500 }
    );
  }
}
