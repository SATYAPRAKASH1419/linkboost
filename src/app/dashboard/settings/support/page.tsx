import Link from 'next/link';

export default function SupportSettingsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-border-subtle bg-surface-card p-6">
        <div className="border-b border-border-subtle pb-4">
          <h2 className="font-display text-lg font-semibold tracking-tight text-text-primary">
            Help &amp; Support
          </h2>
          <p className="mt-0.5 text-sm text-text-muted">
            Get help with your page, gated PDFs, or account from a real human.
          </p>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border-subtle bg-surface-panel p-5">
            <p className="text-sm font-semibold text-text-primary">
              Email Support
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Reach us directly for account, billing, or technical issues.
            </p>
            <a
              href="mailto:support@linkboost.bio"
              className="mt-3 inline-block font-mono text-xs font-medium text-brand hover:underline"
            >
              support@linkboost.bio
            </a>
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface-panel p-5">
            <p className="text-sm font-semibold text-text-primary">
              Contact Form
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Send a message or report an issue through our contact page.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-block text-xs font-semibold text-brand hover:underline"
            >
              Open Contact Page →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
