"use client"

import { submitContactForm } from "./actions";
import {useActionState} from "react";
export default function ContactPage() {

    const [state, formAction, isPending] = useActionState(submitContactForm, { success: false, error: null });

    return (
        <main className="mx-auto max-w-3xl p-8">
            <h1 className="text-3xl font-bold">تماس با ما</h1>
            <p className="mt-2 text-gray-600">
                از هر کدام از راههای زیر با ما در ارتباط باش.
            </p>

            <form action={formAction} className="flex flex-col gap-4">
                <input
                    type="text"
                    name="name"
                    placeholder="نام شما"
                    className="p-2 rounded-lg border dark:bg-gray-900 dark:text-white"
                />
                <textarea
                    name="message"
                    placeholder="پیام شما"
                    className="p-2 rounded-lg border dark:bg-gray-900 dark:text-white"
                    rows={4}
                />
                <button
                    type="submit"
                    className="px-4 py-2 bg-brand text-white rounded-lg"
                >
                    {isPending ? "در حال ارسال..." : "ارسال پیام"}
                </button>

                { state.success ? <p className="text-brand">{state.error}</p> : <p className="text-red-500">{state.error}</p>}
            </form>

            <ul className="mt-8 space-y-4">
                <li>
                    📞 تلفن:{" "}
                    <a href="tel:+982100000000" className="text-blue-600" dir="ltr">
                        021-0000-0000
                    </a>
                </li>
                <li>
                    ✉️ ایمیل:{" "}
                    <a href="mailto:hello@example.com" className="text-blue-600">
                        hello@example.com
                    </a>
                </li>
                <li>
                    💼 لینکدین:{" "}
                    <a
                        href="https://www.linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600"
                    >
                        صفحه شرکت
                    </a>
                </li>
            </ul>
        </main>
    );
}