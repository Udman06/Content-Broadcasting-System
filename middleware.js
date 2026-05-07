import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);
const PUBLIC_ROUTES = ["/login"];

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  console.log("MIDDLEWARE HIT:", pathname);

  if (PUBLIC_ROUTES.includes(pathname) || pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

  const token = req.cookies.get("token")?.value;
  console.log("TOKEN FOUND:", !!token);

  if (!token) {
    console.log("NO TOKEN → redirecting to login");
    return NextResponse.redirect(new URL("/login", req.url));
  }

  let payload;
  try {
    const verified = await jwtVerify(token, secret);
    payload = verified.payload;
    console.log("PAYLOAD ROLE:", payload.role);
  } catch (e) {
    console.log("TOKEN INVALID:", e.message);
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (pathname.startsWith("/teacher") && payload.role !== "teacher") {
    console.log("WRONG ROLE → redirecting to principal");
    return NextResponse.redirect(new URL("/principal/dashboard", req.url));
  }
  if (pathname.startsWith("/principal") && payload.role !== "principal") {
    console.log("WRONG ROLE → redirecting to teacher");
    return NextResponse.redirect(new URL("/teacher/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
