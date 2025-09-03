import React, { useState } from "react";

// One-file, responsive React landing page for Ralink
// TailwindCSS recommended. No external UI libs required.

const navItems = [
  { label: "How it works", href: "#how" },
  { label: "Products", href: "#products" },
  { label: "Technology", href: "#technology" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
];

const useCases = [
  {
    title: "Disaster response",
    text:
      "Keep alerts flowing during outages when cellular and fiber are congested or down."
  },
  {
    title: "Rural / off‑grid",
    text: "Bridge long distances with sub‑GHz links and low power nodes."
  },
  {
    title: "Large events",
    text: "Coordinate staff and safety teams across dense, noisy venues."
  },
  {
    title: "Campus safety",
    text: "Reach students and staff with geofenced, role‑based messaging."
  },
  {
    title: "Utilities & field ops",
    text: "Deliver work‑site alerts beyond line‑of‑sight and dead zones."
  },
  {
    title: "Humanitarian missions",
    text: "Deploy rapidly and communicate across challenging terrain."
  }
];

const pricing = [
  {
    name: "Starter",
    price: "$49",
    cadence: "/mo",
    features: [
      "Up to 25 devices",
      "Basic Console & map",
      "Email/SMS fallback (where available)",
      "Community support"
    ]
  },
  {
    name: "Standard",
    price: "$199",
    cadence: "/mo",
    featured: true,
    features: [
      "Up to 200 devices",
      "Geofenced alerts & roles",
      "CAP feed & webhooks",
      "Priority support"
    ]
  },
  {
    name: "Enterprise",
    price: "Contact",
    cadence: "",
    features: [
      "Unlimited devices",
      "SAML/SSO & SCIM",
      "Custom routing policy",
      "Gov/NGO discounts"
    ]
  }
];

const faqs = [
  {
    q: "Does it work without the internet?",
    a:
      "Yes. Ralink forms a self‑healing mesh using TV white‑space, mobile, and Wi‑Fi. Messages route over whatever path is available, including fully offline meshes."
  },
  {
    q: "What if TV white‑space isn’t authorized in my region?",
    a:
      "Ralink supports multiple bearers. If TVWS isn’t available, the mesh uses Wi‑Fi/LTE backhaul while keeping the same Console and App workflows."
  },
  {
    q: "How long does the node battery last?",
    a:
      "Typical 10–36 hours on internal battery depending on traffic and RF. Solar add‑on extends runtime indefinitely in daylight conditions."
  },
  {
    q: "Is it secure?",
    a:
      "Yes. Alerts are end‑to‑end encrypted and signed. Devices use hardware keys for attestation; Console enforces roles and least‑privilege."
  },
  {
    q: "How many devices per mesh?",
    a:
      "Hundreds of nodes per domain are supported; practical limits depend on topology and duty cycle. We help you plan coverage."
  },
  {
    q: "Is this a replacement for official alerting?",
    a:
      "No. Ralink augments—not replaces—official emergency channels. Always follow guidance from local authorities."
  }
];

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-6 w-6 rounded-md bg-[#00B36A]" />
      <span className="font-semibold tracking-tight text-white">Ralink</span>
    </div>
  );
}

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

function Section({ id, heading, sub, children }) {
  return (
    <section id={id} className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          {heading && (
            <h2 className="text-3xl font-bold tracking-tight text-[#0B1B3B] sm:text-4xl">
              {heading}
            </h2>
          )}
          {sub && (
            <p className="mt-3 text-lg text-slate-600">
              {sub}
            </p>
          )}
        </div>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}

function PrimaryButton({ children, href = "#contact", onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="inline-flex items-center justify-center rounded-xl bg-[#FF6A00] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FF6A00]"
    >
      {children}
    </a>
  );
}

function SecondaryButton({ children, href = "#how" }) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-[#0B1B3B] transition hover:bg-white/60 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-300"
    >
      {children}
    </a>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
      <path
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 7 10 17l-6-6"
      />
    </svg>
  );
}

function MeshIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#00B36A]">
      <circle cx="4" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="4" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="20" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="20" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.8 10.2 10.2 5.8M5.8 13.8l4.4 4.4M18.2 10.2l-4.4-4.4M18.2 13.8l-4.4 4.4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#00B36A]">
      <path d="M12 3l7 3v6c0 5-3.5 8.5-7 9-3.5-.5-7-4-7-9V6l7-3z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RadioIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#00B36A]">
      <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 5a7 7 0 017 7M5 12a7 7 0 017-7M12 19a7 7 0 01-7-7M19 12a7 7 0 01-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-[#00B36A]">
      <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#0B1B3B]/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <Logo />
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#beta"
            className="rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold text-white/90 hover:bg-white/10"
          >
            Join the beta
          </a>
          <PrimaryButton href="#contact">Request a demo</PrimaryButton>
        </div>
        <button
          className="inline-flex items-center justify-center rounded-md p-2 text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </Container>
      {open && (
        <div className="border-t border-white/10 bg-[#0B1B3B] md:hidden">
          <Container className="flex flex-col gap-2 py-3">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="py-2 text-white/90">
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-3 pb-3">
              <a
                href="#beta"
                className="rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold text-white/90 hover:bg-white/10"
              >
                Join the beta
              </a>
              <PrimaryButton href="#contact">Request a demo</PrimaryButton>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0B1B3B]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,179,106,0.15)_0,transparent_40%),radial-gradient(circle_at_80%_0%,rgba(255,106,0,0.12)_0,transparent_40%)]" />
      <Container className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Emergency messaging that finds a way.
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-200">
            Ralink bridges TV white‑space, mobile, and Wi‑Fi into a self‑healing mesh so
            communities can send and receive alerts—when it matters most.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <PrimaryButton href="#contact">Request a demo</PrimaryButton>
            <SecondaryButton href="#how">How it works</SecondaryButton>
          </div>
          <div className="mt-10 flex items-center justify-center gap-6 text-white/70">
            <span className="text-sm">Pilot partners</span>
            <div className="h-5 w-20 rounded bg-white/10" />
            <div className="h-5 w-20 rounded bg-white/10" />
            <div className="h-5 w-20 rounded bg-white/10" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Create alert",
      text: "Compose from phone or Console with roles and templates.",
      icon: <RadioIcon />
    },
    {
      title: "Nearest node",
      text: "Your device pairs to the closest Ralink node via Wi‑Fi or BLE.",
      icon: <MapIcon />
    },
    {
      title: "Mesh routing",
      text: "Self‑healing path over TVWS / LTE / Wi‑Fi based on link health.",
      icon: <MeshIcon />
    },
    {
      title: "Recipients",
      text: "Deliver to app, SMS, email, siren API, and CAP feeds.",
      icon: <ShieldIcon />
    }
  ];
  return (
    <Section
      id="how"
      heading="How it works"
      sub="Simple steps, resilient delivery."
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div
            key={s.title}
            className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5F7FA]">
              {s.icon}
            </div>
            <h3 className="text-lg font-semibold text-[#0B1B3B]">{s.title}</h3>
            <p className="mt-2 text-slate-600">{s.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
        <span className="font-semibold">Diagram placeholder:</span> Phone → Ralink Node → Mesh (TVWS / Mobile / Wi‑Fi) → Recipients
      </div>
    </Section>
  );
}

function WhyRalink() {
  const items = [
    {
      title: "Works when congested",
      text: "Alternative paths over TV white‑space and mesh routing keep alerts moving."
    },
    {
      title: "Long‑range, low‑power",
      text: "Sub‑GHz links extend coverage with efficient battery use."
    },
    {
      title: "Secure by design",
      text: "End‑to‑end encryption, signed alerts, device attestation."
    },
    {
      title: "Plug‑and‑play",
      text: "Drop‑in nodes with QR onboarding and zero‑touch provisioning."
    },
    {
      title: "Standards‑friendly",
      text: "Common Alerting Protocol (CAP), webhooks, and REST APIs."
    }
  ];
  return (
    <Section id="why" heading="Why Ralink" sub="Built for resilience, designed for humans.">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-3 text-[#00B36A]"><CheckIcon /></div>
            <h3 className="text-lg font-semibold text-[#0B1B3B]">{item.title}</h3>
            <p className="mt-2 text-slate-600">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function UseCases() {
  return (
    <Section id="use-cases" heading="Use cases" sub="Flexible for cities, campuses, and remote communities.">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {useCases.map((c) => (
          <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#0B1B3B]">{c.title}</h3>
            <p className="mt-2 text-slate-600">{c.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Products() {
  const items = [
    {
      name: "Ralink Node",
      desc:
        "Weather‑sealed, optional solar, TVWS + LTE + Wi‑Fi. Auto‑heals and relays alerts.",
      bullets: ["IP‑rated enclosure", "Battery/solar", "QR onboarding"]
    },
    {
      name: "Ralink App",
      desc: "Issue/receive alerts, offline queue, role‑based access.",
      bullets: ["iOS/Android", "Templates", "Acknowledgements"]
    },
    {
      name: "Ralink Console",
      desc: "Map view, geofenced alerts, audit log, API keys.",
      bullets: ["CAP & webhooks", "RBAC", "Analytics"]
    }
  ];
  return (
    <Section id="products" heading="Products" sub="Hardware, app, and console that work together.">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((p) => (
          <div key={p.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#0B1B3B]">{p.name}</h3>
            <p className="mt-2 text-slate-600">{p.desc}</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {p.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2"><span className="mt-1 text-[#00B36A]"><CheckIcon /></span><span>{b}</span></li>
              ))}
            </ul>
            <a
              href="#spec"
              className="mt-4 inline-block text-sm font-semibold text-[#0B1B3B] underline decoration-slate-300 underline-offset-4 hover:decoration-[#0B1B3B]"
            >
              Download spec sheet
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Technology() {
  const features = [
    {
      title: "TV white‑space",
      text: "Dynamic spectrum with long‑range VHF/UHF links where available."
    },
    {
      title: "Multi‑bearer routing",
      text: "Policy chooses best path by latency, SNR, and link health."
    },
    {
      title: "Security",
      text: "E2E encryption, signed alerts, device attestation, audit log."
    },
    {
      title: "Interoperability",
      text: "CAP, webhooks, REST APIs, SMS fallback (where available)."
    }
  ];
  return (
    <Section id="technology" heading="Technology" sub="Resilient by architecture, efficient by design.">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {features.map((f) => (
          <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-[#0B1B3B]">{f.title}</h3>
            <p className="mt-2 text-slate-600">{f.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-2xl bg-[#F5F7FA] p-6 text-sm text-slate-600">
        <strong className="text-[#0B1B3B]">Compliance note:</strong> Spectrum rules vary by region. Ralink supports configurations aligned with local regulations.
      </div>
    </Section>
  );
}

function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <Section id="pricing" heading="Pricing" sub="Simple tiers with NGO/government discounts.">
      <div className="flex items-center justify-center gap-3">
        <span className={`text-sm ${!annual ? "font-semibold text-[#0B1B3B]" : "text-slate-600"}`}>Monthly</span>
        <button
          onClick={() => setAnnual(!annual)}
          className="relative h-6 w-12 rounded-full bg-slate-200 transition"
          aria-label="Toggle billing"
        >
          <span
            className={`absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-white shadow transition ${annual ? "left-6" : "left-1"}`}
          />
        </button>
        <span className={`text-sm ${annual ? "font-semibold text-[#0B1B3B]" : "text-slate-600"}`}>Annual (save 15%)</span>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {pricing.map((tier) => (
          <div
            key={tier.name}
            className={`rounded-2xl border p-6 shadow-sm ${tier.featured ? "border-[#FF6A00] bg-white" : "border-slate-200 bg-white"}`}
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-lg font-semibold text-[#0B1B3B]">{tier.name}</h3>
              {tier.featured && (
                <span className="rounded-full bg-[#FF6A00]/10 px-2 py-1 text-xs font-semibold text-[#FF6A00]">
                  Most popular
                </span>
              )}
            </div>
            <div className="mt-4 flex items-end gap-1">
              <span className="text-3xl font-bold text-[#0B1B3B]">
                {tier.price === "Contact"
                  ? "Contact"
                  : annual
                  ? tier.name === "Starter"
                    ? "$42"
                    : tier.name === "Standard"
                    ? "$169"
                    : "Custom"
                  : tier.price}
              </span>
              <span className="text-slate-500">{tier.cadence}</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {tier.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-0.5 text-[#00B36A]"><CheckIcon /></span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <PrimaryButton href="#contact">{tier.name === "Enterprise" ? "Contact sales" : "Start trial"}</PrimaryButton>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Evidence() {
  const quotes = [
    {
      quote:
        "Ralink delivered alerts across our valley when the grid was unstable—exactly when we needed it.",
      who: "Emergency Coordinator, Mountain County"
    },
    {
      quote:
        "Setup took minutes. The mesh just… found a path. Our team was impressed.",
      who: "Ops Lead, University Safety"
    }
  ];
  return (
    <Section id="evidence" heading="In the field" sub="Early pilots and testimonials.">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {quotes.map((t, i) => (
          <figure key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <blockquote className="text-slate-700">“{t.quote}”</blockquote>
            <figcaption className="mt-4 text-sm font-medium text-slate-600">{t.who}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

function FAQ() {
  return (
    <Section id="faq" heading="FAQ" sub="Answers to common questions.">
      <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {faqs.map((f, i) => (
          <details key={i} className="group p-6 open:bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
              <h3 className="text-base font-semibold text-[#0B1B3B]">{f.q}</h3>
              <span className="text-slate-500 transition group-open:rotate-45">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
            </summary>
            <p className="mt-3 text-slate-600">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="about" heading="About Ralink" sub="Our mission is resilient, human‑centric communication.">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <p className="text-slate-700">
            Ralink is a startup focused on keeping communities connected when it matters most.
            We blend TV white‑space, mobile networks, and Wi‑Fi into a self‑healing mesh that
            gets critical alerts through. We partner with municipalities, campuses, NGOs, and
            utility providers to pilot and scale deployments.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h4 className="font-semibold text-[#0B1B3B]">Social impact</h4>
          <p className="mt-2 text-sm text-slate-600">
            Discounts for eligible public interest orgs. We align with SDG 11 (Sustainable Cities)
            and SDG 9 (Industry, Innovation & Infrastructure).
          </p>
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" heading="Get in touch" sub="Request a demo or ask about pilots.">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <form
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thanks! We'll reach out shortly.");
          }}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-[#0B1B3B]">Name</label>
              <input className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" required />
            </div>
            <div>
              <label className="text-sm font-medium text-[#0B1B3B]">Organization</label>
              <input className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
            </div>
            <div>
              <label className="text-sm font-medium text-[#0B1B3B]">Email</label>
              <input type="email" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" required />
            </div>
            <div>
              <label className="text-sm font-medium text-[#0B1B3B]">Region</label>
              <input className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-[#0B1B3B]">Use case</label>
              <select className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
                <option>Disaster response</option>
                <option>Rural / off‑grid</option>
                <option>Large events</option>
                <option>Campus safety</option>
                <option>Utilities & field ops</option>
                <option>Other</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="text-sm font-medium text-[#0B1B3B]">Message</label>
              <textarea rows={4} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
            </div>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <PrimaryButton href="#" onClick={(e)=>e.preventDefault()}>Submit</PrimaryButton>
            <span className="text-xs text-slate-500">By submitting, you agree to our <a href="#" className="underline">Privacy Policy</a>.</span>
          </div>
        </form>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h4 className="font-semibold text-[#0B1B3B]">Contact</h4>
          <ul className="mt-3 space-y-2 text-slate-700">
            <li><strong>Email:</strong> hello@ralink.example</li>
            <li><strong>Address:</strong> 123 Signal Way, Cloud City</li>
            <li><strong>Press:</strong> press@ralink.example</li>
          </ul>
          <div className="mt-6 h-48 w-full rounded-xl bg-[#F5F7FA]" aria-label="Map placeholder" />
        </div>
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <section className="bg-[#F5F7FA] py-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-white px-6 py-8 shadow-sm sm:flex-row">
          <div>
            <h3 className="text-xl font-bold text-[#0B1B3B]">Keep your community connected when it matters most.</h3>
            <p className="mt-1 text-slate-600">Ralink augments—not replaces—official emergency channels.</p>
          </div>
          <div className="flex gap-3">
            <SecondaryButton href="#pricing">See pricing</SecondaryButton>
            <PrimaryButton href="#contact">Talk to sales</PrimaryButton>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-white">
      <Container className="py-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-slate-600">
              Resilient emergency messaging over TV white‑space, mobile, and Wi‑Fi.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#0B1B3B]">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><a href="#about" className="hover:underline">About</a></li>
              <li><a href="#status" className="hover:underline">Status/Blog</a></li>
              <li><a href="#careers" className="hover:underline">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#0B1B3B]">Resources</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li><a href="#spec" className="hover:underline">Spec sheets</a></li>
              <li><a href="#api" className="hover:underline">API docs</a></li>
              <li><a href="#privacy" className="hover:underline">Privacy</a> · <a href="#terms" className="hover:underline">Terms</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#0B1B3B]">Newsletter</h4>
            <form className="mt-3 flex gap-2" onSubmit={(e)=>e.preventDefault()}>
              <input type="email" placeholder="you@org.com" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
              <button className="rounded-lg bg-[#FF6A00] px-4 py-2 text-sm font-semibold text-white">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Ralink. All rights reserved.</p>
          <p>WCAG 2.1 AA · Performance optimized · Built with React & Tailwind.</p>
        </div>
      </Container>
    </footer>
  );
}

export default function RalinkLanding() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Skip link for accessibility */}
      <a href="#how" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:p-2 focus:text-[#0B1B3B] focus:shadow">
        Skip to content
      </a>
      <Header />
      <Hero />
      <main>
        <HowItWorks />
        <WhyRalink />
        <UseCases />
        <Products />
        <Technology />
        <Pricing />
        <Evidence />
        <FAQ />
        <About />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
