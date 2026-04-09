import { Logo } from "@/components/brand/logo";

export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[46vh] w-full max-w-7xl items-center justify-center px-4 sm:px-6 md:px-10 lg:px-16">
      <div className="logo-pulse">
        <Logo variant="icon" />
      </div>
    </div>
  );
}
