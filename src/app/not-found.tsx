import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pt-[var(--header-h)]">
      <p className="eyebrow mb-6">404</p>
      <h1 className="display max-w-[14ch] text-6xl lg:text-8xl">
        This page took <em>a wrong turn.</em>
      </h1>
      <p className="mt-6 max-w-md text-lg text-ink-soft">The page you’re looking for has moved or doesn’t exist.</p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button href="/">Back home</Button>
        <Button href="/locations" variant="outline">
          Find a clinic
        </Button>
      </div>
    </section>
  );
}
