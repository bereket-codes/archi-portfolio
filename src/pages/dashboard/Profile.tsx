import { useState } from "react";
import { Check, ImagePlus } from "lucide-react";
import { useArchi } from "@/lib/store";
import { ACADEMIC_LEVELS, PROJECT_CATEGORIES, SOFTWARE_OPTIONS, type AcademicLevel, type ProjectCategory } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

const coverOptions = [
  "/images/hero-villa.jpg",
  "/images/residence.jpg",
  "/images/tower.jpg",
  "/images/interior.jpg",
  "/images/urban.jpg",
  "/images/landscape.jpg",
  "/images/pavilion.jpg",
  "/images/model.jpg",
  "/images/drawings.jpg",
  "/images/library.jpg",
];

export default function Profile() {
  const { portfolio, updatePortfolio } = useArchi();
  const { toast } = useToast();

  const [name, setName] = useState(portfolio?.name ?? "");
  const [title, setTitle] = useState(portfolio?.title ?? "");
  const [university, setUniversity] = useState(portfolio?.university ?? "");
  const [level, setLevel] = useState<AcademicLevel>(portfolio?.level ?? "1st Year");
  const [graduationYear, setGraduationYear] = useState(String(portfolio?.graduationYear ?? 2027));
  const [location, setLocation] = useState(portfolio?.location ?? "");
  const [about, setAbout] = useState(portfolio?.about ?? "");
  const [specializations, setSpecializations] = useState<ProjectCategory[]>(portfolio?.specializations ?? []);
  const [software, setSoftware] = useState<string[]>(portfolio?.software ?? []);
  const [skills, setSkills] = useState(portfolio?.skills.join(", ") ?? "");
  const [cover, setCover] = useState(portfolio?.cover ?? coverOptions[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!portfolio) return null;
  const data = portfolio;

  const aboutWords = about.split(/\s+/).filter(Boolean).length;

  function toggle<T>(list: T[], value: T) {
    return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
  }

  function save() {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = "Enter your full name.";
    if (title.trim().length < 2) nextErrors.title = "Add a professional title.";
    const year = Number(graduationYear);
    if (!Number.isInteger(year) || year < 1990 || year > 2040) nextErrors.graduationYear = "Enter a valid year.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast("Check the highlighted fields");
      return;
    }
    updatePortfolio(data.id, {
      name: name.trim(),
      title: title.trim(),
      university: university.trim(),
      level,
      graduationYear: year,
      location: location.trim(),
      about: about.trim(),
      specializations,
      software,
      skills: skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
      cover,
    });
    toast("Profile saved");
  }

  return (
    <div className="pb-16">
      <div>
        <p className="eyebrow">Public profile</p>
        <h1 className="mt-2 text-display-md font-medium">Profile information</h1>
        <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted">
          This is the introduction that appears at the top of your portfolio and on your card in Explore.
        </p>
      </div>

      <div className="mt-8 space-y-10">
        <section className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" value={name} onChange={(event) => setName(event.target.value)} />
            <FieldError message={errors.name} />
          </div>
          <div>
            <Label htmlFor="title">Professional title</Label>
            <Input
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Architecture Student — Residential & Urban Design"
            />
            <FieldError message={errors.title} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="university">University or school</Label>
            <Input
              id="university"
              value={university}
              onChange={(event) => setUniversity(event.target.value)}
              placeholder="Ethiopian Institute of Architecture, Building Construction and City Development"
            />
          </div>
          <div>
            <Label htmlFor="level">Academic level</Label>
            <Select id="level" value={level} onChange={(event) => setLevel(event.target.value as AcademicLevel)}>
              {ACADEMIC_LEVELS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <Label htmlFor="graduationYear">Graduation</Label>
              <Input
                id="graduationYear"
                type="number"
                value={graduationYear}
                onChange={(event) => setGraduationYear(event.target.value)}
              />
              <FieldError message={errors.graduationYear} />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input id="location" value={location} onChange={(event) => setLocation(event.target.value)} />
            </div>
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="about" hint={`${aboutWords} words · aim for 40–100`}>
              About
            </Label>
            <Textarea
              id="about"
              rows={5}
              value={about}
              onChange={(event) => setAbout(event.target.value)}
              placeholder="What you work on, how you work, and what you are looking for."
            />
          </div>
        </section>

        <section>
          <h2 className="font-display text-[16px] font-medium">Specializations</h2>
          <p className="mt-1 text-[12px] text-muted">Used to match you with the right filters in Explore.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const active = specializations.includes(category);
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSpecializations((prev) => toggle(prev, category))}
                  className={cn(
                    "inline-flex items-center gap-1.5 border px-3 py-2 font-display text-[12px] transition-colors",
                    active ? "border-ink bg-ink text-paper" : "border-ink/15 text-ink/70 hover:border-ink/40",
                  )}
                  aria-pressed={active}
                >
                  {active ? <Check className="h-3 w-3" /> : null}
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="font-display text-[16px] font-medium">Software</h2>
          <p className="mt-1 text-[12px] text-muted">Only list what you can actually use in a studio setting.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {SOFTWARE_OPTIONS.map((tool) => {
              const active = software.includes(tool);
              return (
                <button
                  key={tool}
                  type="button"
                  onClick={() => setSoftware((prev) => toggle(prev, tool))}
                  className={cn(
                    "inline-flex items-center gap-1.5 border px-3 py-2 font-display text-[12px] transition-colors",
                    active ? "border-ink bg-ink text-paper" : "border-ink/15 text-ink/70 hover:border-ink/40",
                  )}
                  aria-pressed={active}
                >
                  {active ? <Check className="h-3 w-3" /> : null}
                  {tool}
                </button>
              );
            })}
          </div>
        </section>

        <section>
          <Label htmlFor="skills" hint="Comma separated">
            Skills
          </Label>
          <Input
            id="skills"
            value={skills}
            onChange={(event) => setSkills(event.target.value)}
            placeholder="Concept design, Physical modelling, Site analysis"
          />
        </section>

        <section>
          <h2 className="flex items-center gap-2 font-display text-[16px] font-medium">
            <ImagePlus className="h-4 w-4 text-muted" />
            Portfolio cover
          </h2>
          <p className="mt-1 text-[12px] text-muted">The first image people see in Explore. Choose your strongest photograph.</p>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {coverOptions.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setCover(src)}
                className={cn(
                  "relative aspect-[4/3] overflow-hidden border-2 transition-all",
                  cover === src ? "border-clay" : "border-transparent opacity-75 hover:opacity-100",
                )}
                aria-label="Use as portfolio cover"
                aria-pressed={cover === src}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
                {cover === src ? (
                  <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center bg-clay text-paper">
                    <Check className="h-3 w-3" />
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone pt-6">
          <p className="text-[11.5px] text-muted">Changes appear on your public portfolio immediately.</p>
          <Button onClick={save} size="md">
            Save profile
          </Button>
        </div>
      </div>
    </div>
  );
}
