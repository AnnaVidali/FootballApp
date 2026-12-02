import { isChristmasSeason } from "@/lib/christmas";
import { ChristmasLights, ChristmasSnow } from "@/components/SeasonalDecor";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The flag comes from the server so the decoration is part of the first
  // paint; the client never decides to add or remove it.
  const seasonal = isChristmasSeason();

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-50 px-4">
      {seasonal && <ChristmasSnow full />}
      <div className="relative w-full max-w-md">
        {seasonal && (
          <div className="mb-4">
            <ChristmasLights />
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
