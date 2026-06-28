export function Hero() {
  return (
    <section className="border p-8 space-y-4">
      <h1>Hero</h1>

      <div className="border p-6">
        Name
      </div>

      <div className="border p-6">
        Gameplay Programmer
      </div>

      <div className="flex gap-4">
        <button className="border px-4 py-2">
          View Projects
        </button>

        <button className="border px-4 py-2">
          Resume
        </button>
      </div>

      <div className="h-48 border flex items-center justify-center">
        Hero Image / Video
      </div>
    </section>
  );
}