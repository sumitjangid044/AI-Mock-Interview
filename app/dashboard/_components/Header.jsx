
"use client";

import React, { useState } from "react";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
    LayoutDashboard,
    CircleHelp,
    BookOpen,
    Code2,
    Menu,
    X,
} from "lucide-react";

function Header() {
    const path = usePathname();
    const [mobileMenu, setMobileMenu] = useState(false);

    const menu = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            name: "Questions",
            path: "/dashboard/questions",
            icon: BookOpen,
        },
        {
            name: "Coding",
            path: "/dashboard/coding",
            icon: Code2,
        },
        {
            name: "How It Works?",
            path: "/dashboard/work",
            icon: CircleHelp,
        },
    ];

    const isActive = (itemPath) => {
        if (itemPath === "/dashboard") {
            return path === "/dashboard";
        }

        return (
            path === itemPath ||
            path.startsWith(itemPath + "/")
        );
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#f5f0ff] via-white to-[#f1eaff] backdrop-blur-xl border-b border-purple-100 shadow-sm">

            <div className="
                w-full
                h-[76px] sm:h-[82px]
                px-4 sm:px-6 lg:px-8
                grid grid-cols-[1fr_auto_1fr]
                items-center
            ">

                {/* Logo - Left Side */}
                <Link
                    href="/dashboard"
                    className="flex items-center justify-self-start shrink-0"
                    onClick={() => setMobileMenu(false)}
                >
                    <Image
                        src="/logo.svg"
                        width={180}
                        height={60}
                        alt="Logo"
                        priority
                        className="
                            w-[145px] sm:w-[165px] lg:w-[180px]
                            h-[48px] sm:h-[54px]
                            object-contain object-left
                        "
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center justify-self-center gap-2">

                    {menu.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.path);

                        return (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`
                                    flex items-center gap-2
                                    px-5 py-3
                                    rounded-full
                                    text-sm font-semibold
                                    transition-all duration-200
                                    ${
                                        active
                                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-purple-200"
                                            : "text-gray-700 hover:bg-purple-50 hover:text-indigo-600"
                                    }
                                `}
                            >
                                <Icon size={17} />
                                {item.name}
                            </Link>
                        );
                    })}

                </nav>

                {/* Right Actions */}
                <div className="flex items-center justify-self-end gap-3 sm:gap-4">

                    <div className="flex items-center">
                        <UserButton />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        aria-label="Toggle menu"
                        onClick={() => setMobileMenu(!mobileMenu)}
                        className="
                            md:hidden
                            w-12 h-12
                            flex items-center justify-center
                            rounded-xl
                            hover:bg-purple-100
                            text-gray-700
                        "
                    >
                        {mobileMenu
                            ? <X size={23} />
                            : <Menu size={23} />
                        }
                    </button>

                </div>

            </div>

            {/* Mobile Navigation */}
            {mobileMenu && (
                <nav className="
                    md:hidden
                    bg-white
                    border-t border-purple-100
                    px-5 py-4
                    shadow-lg
                ">

                    <div className="flex flex-col gap-2">

                        {menu.map((item) => {
                            const Icon = item.icon;
                            const active = isActive(item.path);

                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    onClick={() => setMobileMenu(false)}
                                    className={`
                                        flex items-center gap-3
                                        p-3 rounded-xl
                                        font-medium
                                        transition-all duration-200
                                        ${
                                            active
                                                ? "bg-indigo-50 text-indigo-700"
                                                : "text-gray-600 hover:bg-purple-50"
                                        }
                                    `}
                                >
                                    <Icon size={19} />
                                    {item.name}
                                </Link>
                            );
                        })}

                    </div>

                </nav>
            )}

        </header>
    );
}

export default Header;
