import { NextRequest, NextResponse } from "next/server";
import { EnumTokens } from "./app/services/auth/auth-token.service";

export function proxy(request: NextRequest) {
  const { cookies, nextUrl } = request;
  const { pathname } = nextUrl;

  // Игнорируем все системные маршруты и файлы из /public
  const isSystemRoute =
    pathname.startsWith("/_next") || pathname.startsWith("/favicon.ico");
  const isStaticFile = pathname.match(/\.(jpg|jpeg|png|gif|svg|webp|css|js)$/i);

  if (isSystemRoute || isStaticFile) {
    return NextResponse.next();
  }

  const refreshToken = cookies.get(EnumTokens.REFRESH_TOKEN)?.value;
  const isAuthRoute = pathname.startsWith("/auth");

  console.log("🚀 proxy hit:", pathname, "token:", refreshToken);

  if (!refreshToken && !isAuthRoute)
    return NextResponse.redirect(new URL("/auth", request.url));
  if (refreshToken && isAuthRoute)
    return NextResponse.redirect(new URL("/", request.url));

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico).*)"], // все маршруты кроме системных
};
