import type { CSSProperties } from "react";
import { Images } from "../assets/images";

type ProjectLink = {
  label: string;
  href: string;
};

type FeaturedProject = {
  title: string;
  tagline: string;
  description: string;
  role: string;
  tech: string[];
  img: string;
  links: ProjectLink[];
};

type ArchiveItem = {
  title: string;
  note?: string;
  href?: string;
  linkLabel?: string;
};

const featuredProjects: FeaturedProject[] = [
  {
    title: "InvoicePal",
    tagline: "AI invoicing assistant for freelancers and teams",
    description:
      "InvoicePal turns a short prompt or an existing client into a polished invoice, sends it with a payment link, tracks payment, and follows up automatically. Quotes, invoices and receipts stay on one document model, with a dashboard for clients, recurring invoices and team access. It is in public beta on web and iOS, and free during the waitlist.",
    role: "Founder and builder",
    tech: ["Expo", "FastAPI", "Supabase"],
    img: Images.invoicePal,
    links: [{ label: "Visit site", href: "https://getinvoicepal.com" }],
  },
  {
    title: "PitchBook NG",
    tagline:
      "Book football pitches in Abuja with live availability, payments, and QR tickets",
    description:
      "Players in Abuja and across Nigeria use PitchBook NG to find a pitch, check real-time availability, and book a session in the app. Payment happens in the app, and each booking is a QR ticket. The player app is live on the App Store, and Google Play is listed as coming soon.",
    role: "Lead engineer",
    tech: ["Expo", "React Native", "Flutterwave", "Supabase"],
    img: Images.pitchBook,
    links: [
      { label: "Visit site", href: "https://pitchbookng.com" },
      {
        label: "App Store",
        href: "https://apps.apple.com/ng/app/pitchbook-ng/id6757698794",
      },
    ],
  },
  {
    title: "PitchBook NG for pitch owners",
    tagline: "Manage slots, bookings, and payouts for football pitches",
    description:
      "Pitch owners get a companion app and web portal to run the venue. They onboard a facility, set pricing and availability, and manage bookings and staff. Tickets are scanned at the gate, and earnings are tracked with ledger-based payouts.",
    role: "Lead engineer",
    tech: ["Expo", "React Native", "Supabase"],
    img: Images.pitchBookOrg,
    links: [{ label: "Visit site", href: "https://org.pitchbookng.com" }],
  },
  {
    title: "Nadir",
    tagline: "Online volunteering platform for people and organisations in Nigeria",
    description:
      "Nadir matches volunteers with organisations so people can gain experience, grow their network and skills, and organisations can bring in extra capacity. The live site includes sign-up, a dashboard and pricing, and describes a rebrand from Jagora to Nadir.",
    role: "Full-stack developer on a team",
    tech: ["Next.js"],
    img: Images.nadir,
    links: [{ label: "Visit site", href: "https://nadirovp.org" }],
  },
  {
    title: "Satomen Investment SA",
    tagline: "Company website for a petroleum supply and logistics operator",
    description:
      "A marketing site for Satomen Investment SA, incorporated in 2023 and based in Malabo, Equatorial Guinea. The company offers end-to-end petroleum supply and logistics across marine, road and terminal operations. The public site covers About, Services, Projects, the team, and contact.",
    role: "Designed and built the site",
    tech: ["Vite", "React"],
    img: Images.satoMen,
    links: [
      { label: "Visit site", href: "https://www.satomeninvestmentsa.net" },
    ],
  },
];

const earlierWork: { group: string; items: ArchiveItem[] }[] = [
  {
    group: "Web",
    items: [
      {
        title: "I-Cart",
        note: "A dashboard for an online food ordering business.",
        href: "https://geticart.com",
        linkLabel: "Visit site",
      },
      {
        title: "Gas-Zone Limited",
        note: "A simple landing page for an oil and gas company.",
      },
      { title: "The Carbon Group" },
      {
        title: "School Profile",
        note: "A web app for managing and displaying school profiles.",
        href: "https://github.com/yusufdimari/SchoolProfile",
        linkLabel: "GitHub",
      },
    ],
  },
  {
    group: "Mobile",
    items: [
      { title: "Pami Factura" },
      { title: "AMD Facility Management" },
      { title: "My Scholar" },
      { title: "PumpyFix Mobile" },
      { title: "Kroo" },
    ],
  },
  {
    group: "Backend",
    items: [
      {
        title: "The Carbon Group server",
        note: "Backend for The Carbon Group marketplace. Interacts with a smart contract and is built with Node.js, Express, and MongoDB.",
      },
      {
        title: "My Scholar server",
        note: "Backend for the My Scholar mobile application, built with Node.js, Express, and MongoDB.",
      },
      {
        title: "PumpyFix server",
        note: "Backend for a handyman mobile application, built with Node.js, Express, and MongoDB.",
        href: "https://github.com/yusufdimari/pumpyfix-server",
        linkLabel: "GitHub",
      },
    ],
  },
];

export const Portfolio = () => {
  return (
    <section>
      <h2 className="font-bold text-2xl mb-5">My Portfolio</h2>

      <h3 className="font-bold text-lg mb-4">Featured</h3>
      <ul className="flex flex-col gap-6 mb-10">
        {featuredProjects.map((project, index) => (
          <li
            key={project.title}
            className="stagger-item"
            style={{ "--stagger": index } as CSSProperties}
          >
            <FeaturedCard project={project} />
          </li>
        ))}
      </ul>

      <h3 className="font-bold text-lg mb-4">Earlier work</h3>
      <div className="flex flex-col gap-6">
        {earlierWork.map((group) => (
          <div key={group.group}>
            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500 mb-2">
              {group.group}
            </p>
            {group.group === "Mobile" ? (
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item.title}
                    className="text-sm border border-black-1/15 rounded-full px-3 py-1 bg-white"
                  >
                    {item.title}
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="border-t border-black-1/10">
                {group.items.map((item) => (
                  <li
                    key={item.title}
                    className="border-b border-black-1/10 py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                  >
                    <div>
                      <p className="font-semibold text-sm">{item.title}</p>
                      {item.note && (
                        <p className="text-sm text-neutral-700">{item.note}</p>
                      )}
                    </div>
                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-amber-800 underline underline-offset-2 shrink-0 hover:text-amber-950"
                      >
                        {item.linkLabel}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

function FeaturedCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="bg-white rounded-3xl border border-black-1 overflow-hidden md:flex md:items-center">
      <img
        src={project.img}
        alt={`${project.title} homepage`}
        className="w-full h-auto md:w-[46%] md:shrink-0"
      />
      <div className="p-4 sm:p-5 flex flex-col gap-3 md:flex-1 md:min-w-0">
        <div>
          <h4 className="font-bold text-xl leading-tight">{project.title}</h4>
          <p className="text-sm font-medium text-neutral-700 mt-1">
            {project.tagline}
          </p>
        </div>
        <p className="text-sm text-neutral-800">{project.description}</p>
        <p className="text-sm font-medium text-neutral-800">
          Role · {project.role}
        </p>
        <ul className="flex flex-wrap gap-2">
          {project.tech.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center bg-black-1 text-gold text-xs rounded-full px-2.5 py-1"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center justify-center min-h-[44px] px-4 rounded-full text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                index === 0
                  ? "bg-black-1 text-gold hover:opacity-90"
                  : "border border-black-1 text-black-1 hover:bg-black-1 hover:text-gold"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
