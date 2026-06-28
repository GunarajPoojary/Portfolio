export function Footer() {
  return (
    <footer className="border-t p-6">
      <div className="flex justify-between items-center text-sm text-muted-foreground">
        <p>© 2025 Gunaraj Poojary. All rights reserved.</p>

        <div className="flex gap-6">
          <a href="https://github.com/gunaraj" className="hover:underline">
            GitHub
          </a>
          <a href="https://linkedin.com/in/gunaraj" className="hover:underline">
            LinkedIn
          </a>
          <a href="mailto:gunaraj@example.com" className="hover:underline">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
