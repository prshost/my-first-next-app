import { signIn } from "@/auth";

export default function LoginPage() {
    return (
        <div className="flex items-center justify-center px-4 mt-12">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-8">

                <h1 className="text-2xl font-bold text-slate-800 text-center mb-8">
                    ورود به حساب کاربری
                </h1>

                <form
                    action={async (formData) => {
                        "use server"

                        await signIn('credentials',{
                            email: formData.get("email"),
                            password: formData.get("password"),
                            redirectTo: "/posts",
                        })
                    }}
                    className="space-y-5"
                >

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                            ایمیل
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            placeholder="example@email.com"
                            className="w-full h-12 px-4 rounded-lg border border-slate-300 bg-slate-50 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                            رمز عبور
                        </label>

                        <input
                            type="password"
                            id="password"
                            name="password"
                            required
                            placeholder="رمز عبور خود را وارد کنید"
                            className="w-full h-12 px-4 rounded-lg border border-slate-300 bg-slate-50 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full h-12 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors"
                    >
                        ورود
                    </button>

                </form>
            </div>
        </div>
    )
}