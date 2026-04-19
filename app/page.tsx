export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-24">
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Adrian Wupperman
        </h1>
        <p className="max-w-md text-base text-muted-foreground">
          Personal landing page. Scaffolded with Next.js 15, Tailwind v4,
          shadcn/ui, and Framer Motion.
        </p>
      </div>
    </main>
  );
}
