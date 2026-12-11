import {auth} from "@/auth";
import {redirect} from "next/navigation";
import {getPostsByUser} from "@/lib/posts";
import Link from "next/link";
import Image from "next/image";
import ProfileEditForm from "@/app/profile/profile-edit-form";
import ChangePasswordForm from "@/app/profile/change-password-form";
import AvatarUploadForm from "@/app/profile/avatar-upload-form";
import { findUserById } from "@/lib/users";

export default async function ProfilePage() {

    const session = await auth()

    if (!session?.user) {
        redirect("/login");
    }

    const [posts, user] = await Promise.all([
         await getPostsByUser(Number(session?.user.id)),
         await findUserById(session?.user?.id)
    ])
    
    const avatarUrl = user?.avatarUrl ?? null

    const displayName = user?.name ?? session.user.name ?? "کاربر بدون نام";

    return (
        <main className="p-4 md:p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-display text-brand mb-4">پروفایل من</h1>

        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={`تصویر پروفایل`}
            width={96}
            height={96}
            className="w-24 h-24 rounded-full object-cover"
            priority
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-brand/10 text-brand flex items-center justify-center text-3xl font-display">
            {displayName.charAt(0)}
          </div>
        )}

            <section className="border rounded-lg p-4 mb-6">
                <p className="font-semibold">{displayName ?? "کاربر بدون نام"}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                    {session.user.email}
                </p>
            </section>

            <h2 className="text-lg font-display text-brand mb-2">ویرایش اطلاعات</h2>
            <div className="mb-6">
                <ProfileEditForm currentName={displayName}/>
            </div>

            <h2 className="text-lg font-display text-brand mb-2">امنیت حساب</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                برای تغییر رمز عبور، ابتدا رمز فعلی خود را وارد کنید.
            </p>
            <div className="mb-6">
                <ChangePasswordForm />
            </div>

            <h2 className="text-lg font-display text-brand mb-2">تصویر پروفایل</h2>
      <div className="mb-6">
        <AvatarUploadForm />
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