import {auth} from "@/auth";
import {NextResponse} from "next/server";

export default auth( (req) => {

    const isLoggedIn = !!req.auth;

    const pathname = req.nextUrl.pathname;

    const isProtectedPath = pathname  === "/posts/new" || /^\/posts\/\d+\/edit$/.test(pathname );

    if (!isLoggedIn && isProtectedPath) {

        const loginUrl = new URL("login", req.nextUrl.origin);

        return NextResponse.redirect(loginUrl);
    }
})

export const config = {
    matcher: ["/posts/:id*/edit", "/posts/new"],
}