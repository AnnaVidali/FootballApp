import { isChristmasSeason } from "@/lib/christmas";
import { ChristmasGarland, ChristmasSnow } from "@/components/SeasonalDecor";
import { Snowman } from "@/components/SeasonalIcons";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The flag comes from the server so the decoration is part of the first
  // paint; the client never decides to add or remove it.
  const seasonal = isChristmasSeason();

  return (
    <div
      className={`relative flex min-h-screen items-center justify-center px-4 ${
        seasonal
          ? "bg-gradient-to-b from-sky-100 via-sky-50 to-gray-50"
          : "bg-gray-50"
      }`}
    >
      {seasonal && (
        <>
          <div className="seasonal-garland--auth absolute inset-x-0 top-0">
            <ChristmasGarland />
          </div>
          <ChristmasSnow full className="z-20" />
          {/* Peeks out from behind the card on short screens and sits in the
              corner on taller ones. Decorative only. */}
          <Snowman className="pointer-events-none absolute bottom-0 left-2 z-0 h-24 w-16 opacity-95 sm:left-6 sm:h-32 sm:w-20" />
        </>
      )}
      <div className="relative z-10 w-full max-w-md">{children}</div>
    </div>
  );
}
