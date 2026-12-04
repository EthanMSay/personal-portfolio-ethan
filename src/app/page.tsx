import Hero from "@/components/sections/Hero";
import FeaturedProjects from "@/components/sections/FeaturedProjects";

export default function Home() {
  return (
    <main>
      <Hero />

      <FeaturedProjects />

      {/* About */}
      <section
        id="about"
        className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-24"
      >
        <div className="border-t border-border pt-10">

          <div className="flex items-center gap-4">
            <span className="font-mono text-sm text-accent">
              02 /
            </span>

            <h2 className="text-3xl font-semibold tracking-tight">
              A little about me.
            </h2>
          </div>

          <p className="mt-6 text-muted">
            More about me coming soon.
          </p>

        </div>
      </section>
    </main>
  );
}