import { NextResponse } from "next/server";

const DEMO_ADMIN_EMAIL =
  process.env.ADMIN_EMAIL ?? "admin@theappleplace.lk";
const DEMO_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "admin123";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (
      email === DEMO_ADMIN_EMAIL.toLowerCase() &&
      password === DEMO_ADMIN_PASSWORD
    ) {
      return NextResponse.json({
        authenticated: true,
        admin: {
          email: DEMO_ADMIN_EMAIL,
          name: "Store Manager",
          role: "Administrator",
        },
        token: `tap-session-${Buffer.from(email).toString("base64")}`,
      });
    }

    return NextResponse.json(
      {
        authenticated: false,
        error: "Invalid email or password. Please check the demo credentials.",
      },
      { status: 401 }
    );
  } catch {
    return NextResponse.json(
      { authenticated: false, error: "Invalid login request." },
      { status: 400 }
    );
  }
}
