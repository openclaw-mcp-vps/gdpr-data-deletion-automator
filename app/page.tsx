export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          GDPR Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Automate GDPR deletion requests<br />
          <span className="text-[#58a6ff]">across your entire tech stack</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your SaaS tools, execute user data deletions automatically, maintain audit trails, and stay compliant — without the manual overhead.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $12/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No credit card required to explore. Cancel anytime.</p>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          {[
            { icon: "🔗", title: "Multi-tool integrations", desc: "Connect Stripe, Intercom, HubSpot, Mailchimp and more in minutes." },
            { icon: "📋", title: "Automated audit trails", desc: "Every deletion is logged with timestamps, actor, and status for regulators." },
            { icon: "📄", title: "Deletion reports", desc: "Generate PDF compliance reports for data subjects and DPAs on demand." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white text-sm mb-1">{f.title}</div>
              <div className="text-xs text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-6">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-4xl font-extrabold text-white mb-1">$12<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <div className="text-[#8b949e] text-sm mb-6">Everything included. No tiers.</div>
          <ul className="text-left space-y-2 mb-8">
            {[
              "Unlimited deletion requests",
              "Up to 10 SaaS integrations",
              "Full audit trail & reporting",
              "Email notifications",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get started now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which SaaS tools are supported?",
              a: "We support Stripe, Intercom, HubSpot, Mailchimp, Segment, Zendesk, and more. New integrations are added regularly based on customer requests."
            },
            {
              q: "Is the audit trail legally sufficient for GDPR compliance?",
              a: "Yes. Every deletion event is logged with a timestamp, the requesting user, affected systems, and outcome — meeting Article 17 documentation requirements."
            },
            {
              q: "Can I cancel my subscription at any time?",
              a: "Absolutely. Cancel anytime from your billing portal with no penalties. Your audit logs remain accessible for 90 days after cancellation."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white text-sm mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#6e7681] pb-8">
        &copy; {new Date().getFullYear()} GDPR Data Deletion Automator. Built for EU-facing SaaS teams.
      </footer>
    </main>
  )
}
