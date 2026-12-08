import { NextResponse, type NextRequest } from "next/server";

// Their site answers /SOPP, /RV and /ThemeCamps the same as the lower-case path,
// and their own pages link them that way. Ours does too: any public path with a
// capital letter is sent to its lower-case form (then the old-path redirects apply).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname !== pathname.toLowerCase()) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.toLowerCase();
    return NextResponse.redirect(url, 307);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|img/|files/|legacy/|api/|auth/|admin|icon|apple-icon|og\\.jpg|robots\\.txt|sitemap\\.xml|favicon).*)"],
};
