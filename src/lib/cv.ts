import type { Portfolio } from "./types";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function printPortfolioCv(portfolio: Portfolio) {
  const win = window.open("", "_blank", "noopener,noreferrer,width=900,height=1000");
  if (!win) return false;

  const contact = [
    portfolio.contact.email,
    portfolio.contact.phone,
    portfolio.contact.location ?? portfolio.location,
    portfolio.contact.linkedin,
    portfolio.contact.behance,
    portfolio.contact.website,
  ].filter(Boolean) as string[];

  const projectRows = portfolio.projects
    .filter((project) => project.status === "published")
    .map(
      (project) => `
        <div class="item">
          <div class="item-head">
            <strong>${escapeHtml(project.title)}</strong>
            <span>${project.year}</span>
          </div>
          <p class="muted">${escapeHtml(project.category)}${project.location ? ` · ${escapeHtml(project.location)}` : ""}</p>
          <p>${escapeHtml(project.summary)}</p>
          <p class="muted">Role: ${escapeHtml(project.role)}</p>
        </div>`,
    )
    .join("");

  const education = portfolio.education
    .map(
      (entry) => `
        <div class="item">
          <div class="item-head">
            <strong>${escapeHtml(entry.program)}</strong>
            <span>${entry.startYear}–${entry.endYear ?? "present"}</span>
          </div>
          <p class="muted">${escapeHtml(entry.institution)}</p>
          ${entry.detail ? `<p>${escapeHtml(entry.detail)}</p>` : ""}
        </div>`,
    )
    .join("");

  const experience = portfolio.experience
    .map(
      (entry) => `
        <div class="item">
          <div class="item-head">
            <strong>${escapeHtml(entry.role)}</strong>
            <span>${entry.startYear}–${entry.endYear ?? "present"}</span>
          </div>
          <p class="muted">${escapeHtml(entry.organization)}</p>
          ${entry.detail ? `<p>${escapeHtml(entry.detail)}</p>` : ""}
        </div>`,
    )
    .join("");

  win.document.write(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(portfolio.name)} — CV</title>
<style>
  @page { margin: 18mm; }
  * { box-sizing: border-box; }
  body { font-family: Inter, Helvetica, Arial, sans-serif; color: #20211F; margin: 0; font-size: 11.5px; line-height: 1.55; }
  h1 { font-size: 30px; margin: 0 0 4px; letter-spacing: -0.03em; }
  h2 { font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: #777873; margin: 26px 0 10px; border-bottom: 1px solid #D8D5CE; padding-bottom: 6px; }
  p { margin: 0 0 5px; }
  .muted { color: #777873; }
  .head { display: flex; justify-content: space-between; gap: 24px; border-bottom: 1px solid #20211F; padding-bottom: 16px; }
  .title { font-size: 13px; color: #B66C50; margin-bottom: 8px; }
  .contact { text-align: right; font-size: 10.5px; color: #777873; }
  .item { page-break-inside: avoid; margin-bottom: 12px; }
  .item-head { display: flex; justify-content: space-between; gap: 16px; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 0 28px; }
  ul { margin: 0; padding-left: 16px; }
  li { margin-bottom: 3px; }
  .foot { margin-top: 28px; border-top: 1px solid #D8D5CE; padding-top: 8px; font-size: 9.5px; color: #777873; }
</style>
</head>
<body>
  <div class="head">
    <div>
      <h1>${escapeHtml(portfolio.name)}</h1>
      <p class="title">${escapeHtml(portfolio.title)}</p>
      <p class="muted">${escapeHtml(portfolio.university)}</p>
      <p class="muted">${escapeHtml(portfolio.level)} · Class of ${portfolio.graduationYear}</p>
    </div>
    <div class="contact">${contact.map((line) => `<p>${escapeHtml(line)}</p>`).join("")}</div>
  </div>

  <h2>Profile</h2>
  <p>${escapeHtml(portfolio.about)}</p>

  <h2>Selected projects</h2>
  ${projectRows || "<p class='muted'>No published projects yet.</p>"}

  <div class="two">
    <div>
      <h2>Education</h2>
      ${education || "<p class='muted'>—</p>"}
    </div>
    <div>
      <h2>Experience</h2>
      ${experience || "<p class='muted'>—</p>"}
    </div>
  </div>

  <h2>Software &amp; skills</h2>
  <p>${escapeHtml([...portfolio.software, ...portfolio.skills].join(" · "))}</p>

  <div class="foot">Generated from ${window.location.host}/portfolio/${escapeHtml(portfolio.slug)}</div>
  <script>window.onload = function () { window.print(); };</script>
</body>
</html>`);
  win.document.close();
  return true;
}
