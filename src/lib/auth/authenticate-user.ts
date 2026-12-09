import { connectDB } from "@/lib/mongodb";
import { verifyCredentials } from "@/lib/auth/verify-credentials";
import User from "@/models/user";
import type { AuthPayload } from "@/auth";

export async function authenticateUser(
  email: string,
  password: string
): Promise<AuthPayload | null> {
  await connectDB();

  const user = await User.findOne({ email: email.toLowerCase() }).lean<{
    _id: { toString(): string };
    name: string;
    email: string;
    password: string;
    role?: string;
  } | null>();

  if (!user) {
    return null;
  }

  const isValid = await verifyCredentials(password, user.password);
  if (!isValid) {
    return null;
  }

  return {
    userId: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role ?? "user",
  };
}
