"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {useState} from "react";

const navLinks = [
    { href: "/", label: "خانه" },
    { href: "/about", label: "درباره ما" },
    { href: "/services", label: "خدمات" },
    { href: "/posts", label: "مقالات" },
    { href: "/contact", label: "تماس با ما" },
];

function toggleDarkMode() {

    document.documentElement.classList.toggle("dark");
}
export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    function isActive(href) {
        if (href === "/") return pathname === "/";
        return pathname === href || pathname.startsWith(`${href}/`);
    }

    return (
        <header className="border-b bg-white">
            <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
                <Link href="/" className="text-xl font-bold">
                    شرکت من
                </Link>

                <button onClick={toggleDarkMode} className="ml-4">
                    🌙
                </button>

                <button className="flex md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    ☰
                </button>

                <ul
                    className={`${isOpen ? "flex" : "hidden"} md:flex md:flex-row md:static md:w-auto md:bg-transparent md:gap-2 flex-col absolute top-16 left-0 bg-blue-300 gap-5 z-10 w-40`}
                >
                    {navLinks.map((link) => {
                        const active = isActive(link.href);

                        return (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    aria-current={active ? "page" : undefined}
                                    className={
                                        active
                                            ? "rounded-lg bg-blue-600 px-4 py-2 text-white"
                                            : "rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-100"
                                    }
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </header>
    );
}