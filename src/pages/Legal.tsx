import { useLocation, Link } from "react-router-dom";

const content = {
  "/privacy": {
    eyebrow: "Privacy",
    title: "Privacy policy",
    intro:
      "Plain language, because privacy policies should be readable. This is a working draft for the Archi pilot in Ethiopia.",
    sections: [
      {
        heading: "What we collect",
        body: "Account details (name, email, password hash) and the portfolio content you choose to publish: profile information, projects, images, education and contact details. If you add a phone number or social link, it appears on your public portfolio.",
      },
      {
        heading: "What is public",
        body: "A published portfolio is public. Anyone with the URL can view the work, your name, university, academic level and the contact details you publish. Unlisted portfolios are reachable only by link. Draft portfolios are visible only to you.",
      },
      {
        heading: "Who can contact you",
        body: "Only people who visit your portfolio can see your published contact details. We do not sell data or share it with recruiters in bulk.",
      },
      {
        heading: "Your control",
        body: "You can edit or delete your portfolio content at any time, change visibility, and remove your contact details. Deleting a project removes it from the public page immediately.",
      },
      {
        heading: "Images and ownership",
        body: "You keep ownership of everything you upload. By publishing, you confirm the work is yours and give Archi permission to display it on the platform and in previews of the platform.",
      },
    ],
  },
  "/terms": {
    eyebrow: "Terms",
    title: "Terms of service",
    intro: "By using Archi you agree to the points below. We will update this page before the public launch.",
    sections: [
      {
        heading: "Your account",
        body: "You are responsible for keeping your password secure and for the content published from your account. Accounts are for individuals; studios should contact us about team access.",
      },
      {
        heading: "Your work",
        body: "Publish only work you made or contributed to. Group projects are welcome, provided you state your specific contribution. Do not upload work belonging to another person without permission.",
      },
      {
        heading: "Acceptable use",
        body: "No harassment, impersonation, misleading credentials, or content unrelated to architecture and design. We may remove content that breaks these rules.",
      },
      {
        heading: "Availability",
        body: "Archi is in active development. Features may change and the service may be interrupted. Export a copy of your CV regularly if it matters to you.",
      },
      {
        heading: "Contact",
        body: "Questions about these terms: hello@archi.et.",
      },
    ],
  },
} as const;

export default function Legal() {
  const { pathname } = useLocation();
  const page = content[pathname as keyof typeof content] ?? content["/privacy"];

  return (
    <div className="shell max-w-3xl py-16 lg:py-24">
      <p className="eyebrow">{page.eyebrow}</p>
      <h1 className="mt-4 text-display-lg font-medium">{page.title}</h1>
      <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink/70">{page.intro}</p>
      <p className="mt-3 text-[12px] text-muted">Last updated November 2026</p>

      <div className="mt-12 space-y-10 border-t border-stone pt-10">
        {page.sections.map((section, index) => (
          <section key={section.heading}>
            <div className="flex items-baseline gap-3">
              <span className="font-editorial text-[13px] text-clay">{String(index + 1).padStart(2, "0")}</span>
              <h2 className="font-display text-[18px] font-medium">{section.heading}</h2>
            </div>
            <p className="mt-3 pl-8 text-[14px] leading-[1.8] text-ink/70">{section.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-14 border-t border-stone pt-6 text-[13px] text-muted">
        Questions?{" "}
        <a href="mailto:hello@archi.et" className="underline underline-offset-4 hover:text-ink">
          hello@archi.et
        </a>{" "}
        ·{" "}
        <Link to={pathname === "/privacy" ? "/terms" : "/privacy"} className="underline underline-offset-4 hover:text-ink">
          Read the {pathname === "/privacy" ? "terms" : "privacy policy"}
        </Link>
      </div>
    </div>
  );
}
