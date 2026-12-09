import { NextResponse } from "next/server";
import { AUTH_COOKIE_NAME, signAuthToken } from "@/auth";
import { hashPassword } from "@/lib/auth/verify-credentials";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";
import { registerSchema } from "@/schema/user";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    await connectDB();

    const email = parsed.data.email.toLowerCase();
    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const hashedPassword = await hashPassword(parsed.data.password);
    const created = await User.create({
      name: parsed.data.name,
      email,
      password: hashedPassword,
    });

    const userPayload = {
      userId: created._id.toString(),
      name: created.name,
      email: created.email,
      role: created.role ?? "user",
    };

    const token = await signAuthToken(userPayload);
    const response = NextResponse.json({ user: userPayload }, { status: 201 });

    response.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { error: "Failed to register user" },
      { status: 500 }
    );
  }
}
