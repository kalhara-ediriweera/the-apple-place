import { NextResponse } from "next/server";

const ADMIN_EMAIL =
  process.env.ADMIN_EMAIL ?? "theappleplace.info@gmail.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "Theappleplace@2026";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (email === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASSWORD) {
      return NextResponse.json({
        authenticated: true,
        admin: {
          email: ADMIN_EMAIL,
          name: "Store Manager",
          role: "Administrator",
        },
        token: `tap-session-${Buffer.from(email).toString("base64")}`,
      });
    }

    return NextResponse.json(
      {
        authenticated: false,
        error: "Invalid email or password.",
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
