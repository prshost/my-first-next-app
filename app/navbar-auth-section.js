import {auth} from "@/auth";
import Link from "next/link";
import {logoutAction} from "@/actions/auth";

export async function NavbarAuthSection() {

    const session = await auth();

    return (
        <>
            { session ? (
                <form action={logoutAction}>
                    <span>خوش آمدید، {session.user.name}</span>
                    |
                    <Link href="/profile">پروفایل</Link>
                    |
                    <button type="submit">خروج</button>
                </form>
            ) :
                <>
                    <Link href="/login">ورود</Link>
                    |
                    <Link href="/register">ثبت نام</Link>
                </>
            }
        </>
    )
}