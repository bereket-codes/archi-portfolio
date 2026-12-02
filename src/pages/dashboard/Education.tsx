import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useArchi } from "@/lib/store";
import type { EducationEntry, ExperienceEntry } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

type Draft = {
  program: string;
  institution: string;
  startYear: string;
  endYear: string;
  detail: string;
};

const emptyDraft: Draft = { program: "", institution: "", startYear: "", endYear: "", detail: "" };

export default function Education() {
  const { portfolio, updatePortfolio } = useArchi();
  const { toast } = useToast();

  const [eduDraft, setEduDraft] = useState<Draft>(emptyDraft);
  const [expDraft, setExpDraft] = useState<Draft>(emptyDraft);
  const [showEdu, setShowEdu] = useState(false);
  const [showExp, setShowExp] = useState(false);

  if (!portfolio) return null;
  const data = portfolio;

  function addEducation() {
    const startYear = Number(eduDraft.startYear);
    if (!eduDraft.program.trim() || !eduDraft.institution.trim() || !Number.isInteger(startYear)) {
      toast("Add a programme, institution and start year");
      return;
    }
    const entry: EducationEntry = {
      id: `e-${Date.now()}`,
      program: eduDraft.program.trim(),
      institution: eduDraft.institution.trim(),
      startYear,
      endYear: eduDraft.endYear ? Number(eduDraft.endYear) : null,
      detail: eduDraft.detail.trim() || undefined,
    };
    updatePortfolio(data.id, { education: [...data.education, entry] });
    setEduDraft(emptyDraft);
    setShowEdu(false);
    toast("Education entry added");
  }

  function addExperience() {
    const startYear = Number(expDraft.startYear);
    if (!expDraft.program.trim() || !expDraft.institution.trim() || !Number.isInteger(startYear)) {
      toast("Add a role, organisation and start year");
      return;
    }
    const entry: ExperienceEntry = {
      id: `x-${Date.now()}`,
      role: expDraft.program.trim(),
      organization: expDraft.institution.trim(),
      startYear,
      endYear: expDraft.endYear ? Number(expDraft.endYear) : null,
      detail: expDraft.detail.trim() || undefined,
    };
    updatePortfolio(data.id, { experience: [...data.experience, entry] });
    setExpDraft(emptyDraft);
    setShowExp(false);
    toast("Experience entry added");
  }

  return (
    <div className="pb-16">
      <p className="eyebrow">Background</p>
      <h1 className="mt-2 text-display-md font-medium">Education &amp; experience</h1>
      <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted">
        Studios read this section for context. Keep it short — three entries are usually enough.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        {/* EDUCATION */}
        <section>
          <div className="flex items-center justify-between border-b border-ink/15 pb-3">
            <h2 className="font-display text-[15px] font-medium">Education</h2>
            <button
              type="button"
              onClick={() => setShowEdu((value) => !value)}
              className="inline-flex items-center gap-1 font-display text-[11.5px] text-muted hover:text-ink"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>

          {showEdu ? (
            <div className="mt-4 space-y-3 border border-stone bg-[#F1EFE9] p-4">
              <div>
                <Label htmlFor="edu-program">Programme</Label>
                <Input
                  id="edu-program"
                  value={eduDraft.program}
                  onChange={(event) => setEduDraft({ ...eduDraft, program: event.target.value })}
                  placeholder="BSc Architecture"
                />
              </div>
              <div>
                <Label htmlFor="edu-institution">Institution</Label>
                <Input
                  id="edu-institution"
                  value={eduDraft.institution}
                  onChange={(event) => setEduDraft({ ...eduDraft, institution: event.target.value })}
                  placeholder="EiABC, Addis Ababa University"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="edu-start">Start year</Label>
                  <Input
                    id="edu-start"
                    type="number"
                    value={eduDraft.startYear}
                    onChange={(event) => setEduDraft({ ...eduDraft, startYear: event.target.value })}
                    placeholder="2021"
                  />
                </div>
                <div>
                  <Label htmlFor="edu-end" hint="Blank if ongoing">
                    End year
                  </Label>
                  <Input
                    id="edu-end"
                    type="number"
                    value={eduDraft.endYear}
                    onChange={(event) => setEduDraft({ ...eduDraft, endYear: event.target.value })}
                    placeholder="2026"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="edu-detail" hint="Optional">
                  Note
                </Label>
                <Textarea
                  id="edu-detail"
                  rows={2}
                  value={eduDraft.detail}
                  onChange={(event) => setEduDraft({ ...eduDraft, detail: event.target.value })}
                  placeholder="Thesis: Incremental housing in the inner city."
                />
              </div>
              <div className="flex gap-2 pt-1">
                <Button size="sm" onClick={addEducation}>
                  Add entry
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setShowEdu(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : null}

          <ul className="mt-4 space-y-5">
            {portfolio.education.length === 0 && !showEdu ? (
              <li className="border border-dashed border-stone p-6 text-[12.5px] text-muted">No education entries yet.</li>
            ) : null}
            {portfolio.education.map((entry) => (
              <li key={entry.id} className="flex items-start justify-between gap-3 border-b border-stone pb-4">
                <div>
                  <p className="font-display text-[13.5px] font-medium">{entry.program}</p>
                  <p className="mt-0.5 text-[12px] text-muted">{entry.institution}</p>
                  <p className="mt-1 text-[11.5px] tabular-nums text-muted">
                    {entry.startYear}–{entry.endYear ?? "present"}
                  </p>
                  {entry.detail ? <p className="mt-2 text-[12px] leading-relaxed text-ink/60">{entry.detail}</p> : null}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updatePortfolio(portfolio.id, {
                      education: portfolio.education.filter((item) => item.id !== entry.id),
                    });
                    toast("Education entry removed");
                  }}
                  className="mt-1 p-1 text-muted transition-colors hover:text-clay-deep"
                  aria-label={`Remove ${entry.program}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* EXPERIENCE */}
        <section>
          <div className="flex items-center justify-between border-b border-ink/15 pb-3">
            <h2 className="font-display text-[15px] font-medium">Experience</h2>
            <button
              type="button"
              onClick={() => setShowExp((value) => !value)}
              className="inline-flex items-center gap-1 font-display text-[11.5px] text-muted hover:text-ink"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>

          {showExp ? (
            <div className="mt-4 space-y-3 border border-stone bg-[#F1EFE9] p-4">
              <div>
                <Label htmlFor="exp-role">Role</Label>
                <Input
                  id="exp-role"
                  value={expDraft.program}
                  onChange={(event) => setExpDraft({ ...expDraft, program: event.target.value })}
                  placeholder="Design Intern"
                />
              </div>
              <div>
                <Label htmlFor="exp-org">Organisation</Label>
                <Input
                  id="exp-org"
                  value={expDraft.institution}
                  onChange={(event) => setExpDraft({ ...expDraft, institution: event.target.value })}
                  placeholder="Studio Xia Architects"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="exp-start">Start year</Label>
                  <Input
                    id="exp-start"
                    type="number"
                    value={expDraft.startYear}
                    onChange={(event) => setExpDraft({ ...expDraft, startYear: event.target.value })}
                    placeholder="2024"
                  />
                </div>
                <div>
                  <Label htmlFor="exp-end" hint="Blank if current">
                    End year
                  </Label>
                  <Input
                    id="exp-end"
                    type="number"
                    value={expDraft.endYear}
                    onChange={(event) => setExpDraft({ ...expDraft, endYear: event.target.value })}
                    placeholder="2025"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="exp-detail" hint="Optional">
                  What you did
                </Label>
                <Textarea
                  id="exp-detail"
                  rows={2}
                  value={expDraft.detail}
                  onChange={(event) => setExpDraft({ ...expDraft, detail: event.target.value })}
                  placeholder="Produced drawings and a 1:200 model for a housing competition."
                />
              </div>
              <div className="flex gap-2 pt-1">
                <Button size="sm" onClick={addExperience}>
                  Add entry
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setShowExp(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : null}

          <ul className="mt-4 space-y-5">
            {portfolio.experience.length === 0 && !showExp ? (
              <li className="border border-dashed border-stone p-6 text-[12.5px] text-muted">No experience entries yet.</li>
            ) : null}
            {portfolio.experience.map((entry) => (
              <li key={entry.id} className="flex items-start justify-between gap-3 border-b border-stone pb-4">
                <div>
                  <p className="font-display text-[13.5px] font-medium">{entry.role}</p>
                  <p className="mt-0.5 text-[12px] text-muted">{entry.organization}</p>
                  <p className="mt-1 text-[11.5px] tabular-nums text-muted">
                    {entry.startYear}–{entry.endYear ?? "present"}
                  </p>
                  {entry.detail ? <p className="mt-2 text-[12px] leading-relaxed text-ink/60">{entry.detail}</p> : null}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updatePortfolio(portfolio.id, {
                      experience: portfolio.experience.filter((item) => item.id !== entry.id),
                    });
                    toast("Experience entry removed");
                  }}
                  className="mt-1 p-1 text-muted transition-colors hover:text-clay-deep"
                  aria-label={`Remove ${entry.role}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
