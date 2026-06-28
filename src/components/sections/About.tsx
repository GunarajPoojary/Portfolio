export function About() {
  return (
    <section className="border p-8 space-y-6">
      <h2>About</h2>

      <div className="border p-6 space-y-4">
        <p>
          I'm Gunaraj Poojary, a gameplay programmer with a passion for crafting the core
          systems that define how a game feels to play. My work lives at the intersection
          of code and player experience — from responsive character controllers to emergent
          AI behaviours.
        </p>

        <p>
          I approach every project with a game-feel-first mindset: if it doesn't feel right,
          it doesn't ship. I prototype fast, iterate often, and document everything.
        </p>

        <p>
          Outside of games, I'm interested in simulation systems, procedural generation,
          and tools that help other developers work faster.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="border p-4 space-y-1">
          <p className="text-sm text-muted-foreground">Focus</p>
          <p>Gameplay Systems, AI, Physics</p>
        </div>
        <div className="border p-4 space-y-1">
          <p className="text-sm text-muted-foreground">Engines</p>
          <p>Unity, Unreal Engine</p>
        </div>
        <div className="border p-4 space-y-1">
          <p className="text-sm text-muted-foreground">Languages</p>
          <p>C#, C++, TypeScript</p>
        </div>
        <div className="border p-4 space-y-1">
          <p className="text-sm text-muted-foreground">Availability</p>
          <p>Open to opportunities</p>
        </div>
      </div>
    </section>
  );
}
