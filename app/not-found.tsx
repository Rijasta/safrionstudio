import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[90svh] items-center overflow-hidden bg-ink">
      <LogoMark className="pointer-events-none absolute -right-[10vw] top-1/2 w-[70vw] -translate-y-1/2 text-paper/[0.04]" title="" />
      <div className="container-x relative">
        <p className="eyebrow text-gold">404</p>
        <h1 className="display mt-6 text-[clamp(2.6rem,9vw,9rem)]">
          Lost the
          <br />
          thread.
        </h1>
        <p className="mt-6 max-w-md text-paper/65">This page doesn&apos;t exist, or it moved. Let&apos;s get you back to the work.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back home</Button>
          <Button href="/work" variant="outline">
            See the work
          </Button>
        </div>
      </div>
    </section>
  );
}
