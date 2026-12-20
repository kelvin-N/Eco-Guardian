import { Link } from "react-router-dom";

function LegalLayout({ title, description, children }) {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <Link
          to="/"
          className="text-sm font-bold text-emerald-700 hover:text-emerald-600 dark:text-emerald-400"
        >
          ← Eco-Guardian
        </Link>
        <h1 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">{description}</p>
        <div className="mt-8 space-y-7 text-sm leading-7 sm:text-base">{children}</div>
      </article>
    </main>
  );
}

function Section({ title, children }) {
  return (
    <section>
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="mt-2 space-y-3 text-slate-600 dark:text-slate-300">{children}</div>
    </section>
  );
}

export function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      description="These terms govern use of Eco-Guardian in Ghana and, where applicable, other locations. Replace this draft with approved legal terms before public launch."
    >
      <Section title="Use of the service">
        <p>
          Eco-Guardian provides environmental education, activity tracking, community
          features, incident reporting, events, challenges, and marketplace listings.
          You are responsible for the accuracy of information you submit and for lawful use.
        </p>
      </Section>
      <Section title="Accounts">
        <p>
          Keep account credentials secure and do not impersonate another person or organization.
          We may suspend access to protect users, maintain security, or address violations.
        </p>
      </Section>
      <Section title="Community and marketplace conduct">
        <p>
          Do not post unlawful, harmful, misleading, abusive, fraudulent, or infringing content.
          Marketplace sellers remain responsible for their listings, inventory, fulfillment,
          refunds, and applicable taxes.
        </p>
      </Section>
      <Section title="Payments">
        <p>
          Payments are processed by Paystack. Eco-Guardian does not store your card details.
          Payment and refund terms may also be governed by Paystack and the relevant seller.
        </p>
      </Section>
      <Section title="Disclaimers">
        <p>
          The service is provided subject to applicable law and may be modified or unavailable
          for maintenance. Environmental estimates and educational guidance are informational,
          not professional advice.
        </p>
      </Section>
      <Section title="Contact">
        <p>
          Questions about these terms can be sent to{" "}
          <a className="font-semibold text-emerald-700 underline dark:text-emerald-400" href="mailto:nkelvin781@gmail.com">
            nkelvin781@gmail.com
          </a>.
        </p>
      </Section>
    </LegalLayout>
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      description="A plain-language draft describing the data Eco-Guardian may process for users in Ghana and, where applicable, other locations."
    >
      <Section title="Information we collect">
        <p>
          We may process account details, profile information, activity records, challenge
          participation, event RSVPs, reports, marketplace records, organization inquiries,
          uploaded media, and technical security records.
        </p>
      </Section>
      <Section title="How information is used">
        <p>
          Data is used to provide and secure the service, personalize features, calculate
          scores, operate community functions, process payments, investigate abuse, and
          comply with legal obligations.
        </p>
      </Section>
      <Section title="Firebase and processors">
        <p>
          The app uses Firebase services and may use Paystack for payments. Those providers
          process information according to their own agreements and applicable privacy laws.
        </p>
      </Section>
      <Section title="Retention and deletion">
        <p>
          We retain data only as needed for the purposes described above or as required by law.
          Account deletion is available in Settings, subject to records that must legally remain.
        </p>
      </Section>
      <Section title="Your choices">
        <p>
          You may update profile details, configure some preferences, delete eligible account
          content, and request access or deletion by contacting{" "}
          <a className="font-semibold text-emerald-700 underline dark:text-emerald-400" href="mailto:nkelvin781@gmail.com">
            nkelvin781@gmail.com
          </a>.
        </p>
      </Section>
      <Section title="Privacy contact">
        <p>
          For privacy questions or requests, email{" "}
          <a className="font-semibold text-emerald-700 underline dark:text-emerald-400" href="mailto:nkelvin781@gmail.com">
            nkelvin781@gmail.com
          </a>.
        </p>
      </Section>
    </LegalLayout>
  );
}

export function CopyrightPage() {
  return (
    <LegalLayout
      title="Copyright and Content Policy"
      description="Eco-Guardian copyright notice and content infringement process."
    >
      <Section title="Copyright notice">
        <p>
          © {new Date().getFullYear()} Eco-Guardian. Original app content, branding, and
          interfaces are protected by copyright where applicable. No ownership of user
          submissions or third-party materials is claimed.
        </p>
      </Section>
      <Section title="User content">
        <p>
          By submitting content, you confirm that you have the right to share it and grant
          Eco-Guardian permission to host, process, display, and moderate it for the service.
        </p>
      </Section>
      <Section title="Reporting infringement">
        <p>
          Copyright notices may include the claimed work, the infringing location, your contact
          details, a good-faith statement, an authority statement, and a signature. Send notices
          to{" "}
          <a className="font-semibold text-emerald-700 underline dark:text-emerald-400" href="mailto:nkelvin781@gmail.com">
            nkelvin781@gmail.com
          </a>.
        </p>
      </Section>
      <Section title="Repeat infringement">
        <p>
          Accounts or listings may be removed or restricted when content repeatedly infringes
          rights or violates applicable law.
        </p>
      </Section>
    </LegalLayout>
  );
}
