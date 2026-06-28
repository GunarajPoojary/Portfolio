export function Hero() {
  return (
    <section className="border p-8 space-y-4">
      <h1>Hero</h1>

      <div className="border p-6 space-y-1">
        <p className="text-2xl font-bold">Gunaraj Poojary</p>
        <p className="text-muted-foreground">Gameplay Programmer</p>
      </div>

      <div className="border p-6">
        <p>
          I build the systems that make games feel alive — combat mechanics, AI behaviour,
          physics interactions, and the invisible logic players never see but always feel.
          Currently focused on Unity and Unreal Engine projects.
        </p>
      </div>

      <div className="flex gap-4">
        <button className="border px-4 py-2">View Projects</button>
        <button className="border px-4 py-2">Resume</button>
      </div>

      <div className="h-48 border flex items-center justify-center text-muted-foreground text-sm">
        [ Hero Image / Gameplay Reel Placeholder ]
      </div>
    </section>
  );
}
