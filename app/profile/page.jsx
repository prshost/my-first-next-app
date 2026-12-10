import {auth} from "@/auth";
import {redirect} from "next/navigation";
import {getPostsByUser} from "@/lib/posts";
import Link from "next/link";
import ProfileEditForm from "@/app/profile/profile-edit-form";
import ChangePasswordForm from "@/app/profile/change-password-form";

export default async function ProfilePage() {

    const session = await auth()

    if (!session?.user) {
        redirect("/login");
    }

    const posts = await getPostsByUser(Number(session?.user.id))

    return (
        <main className="p-4 md:p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-display text-brand mb-4">پروفایل من</h1>

            <section className="border rounded-lg p-4 mb-6">
                <p className="font-semibold">{session.user.name ?? "کاربر بدون نام"}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    {session.user.email}
                </p>
            </section>

            <h2 className="text-lg font-display text-brand mb-2">ویرایش اطلاعات</h2>
            <div className="mb-6">
                <ProfileEditForm currentName={session.user.name}/>
            </div>

            <h2 className="text-lg font-display text-brand mb-2">امنیت حساب</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                برای تغییر رمز عبور، ابتدا رمز فعلی خود را وارد کنید.
            </p>
            <div className="mb-6">
                <ChangePasswordForm />
            </div>

            <section className="border rounded-lg p-4 mb-6">
                <ul>
                    {posts.length > 0 ? posts.map((post) => (
                            <li key={post.id} className="border rounded-lg p-4">
                                <Link href={`/posts/${post.id}`}>
                                    <h3 className="text-lg font-display text-brand">
                                        {post.title}
                                    </h3>
                                </Link>
                            </li>
                        )) :
                        <p className="text-gray-500 dark:text-gray-400">
                            هنوز هیچ پستی ننوشته اید.
                        </p>
                    }
                </ul>
            </section>
        </main>
    )
}