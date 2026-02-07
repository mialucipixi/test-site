export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-8 py-32 px-16">
        <h1 className="text-5xl font-bold tracking-tight text-black dark:text-white">
          hello world
        </h1>
        <p className="text-lg text-zinc-500 dark:text-zinc-400">
          it works.
        </p>
      </main>
    </div>
  );
}
