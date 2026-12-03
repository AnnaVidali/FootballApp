"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import SignOutButton from "@/components/SignOutButton";
import { ChristmasGarland, ChristmasSnow } from "@/components/SeasonalDecor";
import { useLocaleContext } from "@/lib/i18n-context";

export default function DashboardShell({
    children,
    teamLogo,
    teamName,
    userName,
    isAdmin,
    role,
    isOwner,
    appVersion,
    seasonal,
}: {
    children: React.ReactNode;
    teamLogo: string | null;
    teamName: string | null;
    userName: string;
    isAdmin: boolean;
    role: string;
    isOwner: boolean;
    appVersion: string;
    seasonal: boolean;
}) {
    const [isOpen, setIsOpen] = React.useState(false);
    const sidebarId = React.useId();
    const hamburgerRef = React.useRef<HTMLButtonElement>(null);
    const sidebarRef = React.useRef<HTMLDivElement>(null);
    const { t } = useLocaleContext();

    React.useEffect(() => {
        if (!isOpen) return;
        function onKeyDown(e: KeyboardEvent) {
            if (e.key === "Escape") {
                setIsOpen(false);
                hamburgerRef.current?.focus();
            }
        }
        window.addEventListener("keydown", onKeyDown);
        // Move focus into the drawer so a keyboard user is not left on the
        // hamburger with the navigation visually covering the page.
        sidebarRef.current?.querySelector<HTMLElement>("nav a")?.focus();
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen]);

    return (
        <div className="relative flex h-screen flex-col overflow-hidden bg-gray-50">
            {/* Season-wide snow behind every dashboard page. The content row
                paints above it; only transparent areas let the flakes show. */}
            {seasonal && <ChristmasSnow full className="z-0" />}
            {/* The garland runs across the full width, above both the sidebar
                and the content. On mobile the drawer slides over it. */}
            {seasonal && (
                <div className="relative z-10 shrink-0 bg-gradient-to-b from-sky-100 to-gray-50">
                    <ChristmasGarland />
                </div>
            )}
            <div className="relative z-10 flex flex-1 overflow-hidden">
                {/* Skip to content link */}
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:shadow-md focus:text-sm focus:font-medium focus:text-gray-900"
                >
                    {t("shell.skipToContent")}
                </a>
                {/* Hamburger button - mobile only. In season it sits below the
                    garland so the lights stay visible across the whole top. */}
                <button
                    ref={hamburgerRef}
                    onClick={() => setIsOpen(true)}
                    className={`fixed left-4 z-50 rounded-md bg-white p-2 shadow-md md:hidden ${
                        seasonal ? "top-[4.5rem]" : "top-4"
                    }`}
                    aria-label={t("shell.openNav")}
                    aria-controls={sidebarId}
                    aria-expanded={isOpen}
                >
                    ☰
                </button>
                {/* Overlay - mobile only, when sidebar is open. A button so it
                    can be dismissed with the keyboard, not just a pointer. */}
                {isOpen && (
                    <button
                        type="button"
                        onClick={() => { setIsOpen(false); hamburgerRef.current?.focus(); }}
                        aria-label={t("shell.closeNav")}
                        className="fixed inset-0 z-40 bg-black/50 md:hidden"
                    />
                )}
                {/* Sidebar column. `invisible` while closed on mobile keeps its
                    links out of the tab order and the accessibility tree. */}
                <div
                    ref={sidebarRef}
                    id={sidebarId}
                    className={`flex flex-col overflow-y-auto overscroll-contain bg-white ${
                        isOpen ? "visible translate-x-0" : "invisible -translate-x-full"
                    } fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 md:visible md:relative md:translate-x-0`}
                >
                    <Sidebar
                        teamLogo={teamLogo}
                        teamName={teamName}
                        userName={userName}
                        isAdmin={isAdmin}
                        role={role}
                        isOwner={isOwner}
                        appVersion={appVersion}
                        seasonal={seasonal}
                        onCloseAction={() => setIsOpen(false)}
                    />
                    <div className="border-t border-gray-200 p-4">
                        <SignOutButton />
                    </div>
                </div>
                {/* Main content */}
                <main
                    id="main-content"
                    className="flex-1 overflow-y-auto pt-16 pl-16 pr-4 md:p-6"
                >
                    {children}
                </main>
            </div>
        </div>
    );
}
