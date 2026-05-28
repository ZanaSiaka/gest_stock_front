import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
    const { pathname } = req.nextUrl;
    const token = req.cookies.get("auth-token")?.value;

    const isLoginPage = pathname.startsWith("/login");

    // Redirige vers login si pas connecté
    if (!isLoginPage && !token) {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    // Empêche d'aller sur login si déjà connecté
    if (isLoginPage && token) {
        return NextResponse.redirect(new URL("/", req.url));
    }

    const requestHeaders = new Headers(req.headers);

    requestHeaders.set(
        "x-user-authenticated",
        token ? "true" : "false"
    );

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
}

export const config = {
    matcher: [
        /*
         * Match toutes les routes sauf :
         * - api
         * - _next/static
         * - _next/image
         * - favicon.ico
         */
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
};