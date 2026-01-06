export default function Contact() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">Contact</h1>

      <div className="bg-gray-50 border border-gray-100 p-8 rounded-lg max-w-lg">
        <p className="text-lg mb-6 text-text-secondary">
          Ready to build? Let&apos;s chat about your project.
        </p>

        <div className="space-y-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
              Email
            </div>
            <a
              href="mailto:hello@example.com"
              className="text-lg font-medium hover:text-accent transition-colors"
            >
              hello@example.com
            </a>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
              Schedule
            </div>
            <a
              href="#"
              className="text-lg font-medium hover:text-accent transition-colors flex items-center gap-2"
            >
              Book a 15-min intro call
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
