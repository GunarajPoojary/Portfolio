export function Contact() {
  return (
    <section className="border p-8 space-y-6">
      <h2>Contact</h2>

      <div className="border p-6 space-y-4">
        <p>
          Interested in working together, or just want to talk about game systems?
          Feel free to reach out — I'm always happy to connect.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="border p-4 space-y-1">
            <p className="text-sm text-muted-foreground">Email</p>
            <p>gunaraj@example.com</p>
          </div>
          <div className="border p-4 space-y-1">
            <p className="text-sm text-muted-foreground">Location</p>
            <p>India · Open to Remote</p>
          </div>
          <div className="border p-4 space-y-1">
            <p className="text-sm text-muted-foreground">GitHub</p>
            <p>github.com/gunaraj</p>
          </div>
          <div className="border p-4 space-y-1">
            <p className="text-sm text-muted-foreground">LinkedIn</p>
            <p>linkedin.com/in/gunaraj</p>
          </div>
        </div>

        <button className="border px-4 py-2 text-sm">Send Message</button>
      </div>
    </section>
  );
}
