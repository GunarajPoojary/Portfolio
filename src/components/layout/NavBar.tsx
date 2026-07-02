export function Navbar() {
  return (
    <header className="border-b p-4">
      <div className="flex justify-between">
        <div>LOGO</div>

        <nav className="flex gap-6">
          <span>About</span>
          <span>Projects</span>
          <span>Contact</span>
        </nav>
      </div>
    </header>
  );
}