import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, Check, ImagePlus, Star, Trash2, Upload } from "lucide-react";
import { useArchi } from "@/lib/store";
import { PROJECT_CATEGORIES, SOFTWARE_OPTIONS, type Project } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { uploadProjectImage } from "@/lib/images";
import { cn } from "@/lib/utils";

const schema = z.object({
  title: z.string().min(3, "Give the project a title of at least 3 characters.").max(90, "Keep the title under 90 characters."),
  category: z.enum(PROJECT_CATEGORIES),
  year: z.coerce
    .number({ invalid_type_error: "Enter a year." })
    .int("Use a whole year.")
    .min(1990, "Enter a year after 1990.")
    .max(2035, "Enter a year up to 2035."),
  location: z.string().optional(),
  summary: z.string().min(20, "Write a short summary of at least 20 characters.").max(240, "Keep the summary under 240 characters."),
  description: z.string().min(60, "The full description needs at least 60 characters."),
  concept: z.string().optional(),
  objectives: z.string().optional(),
  role: z.string().min(2, "Describe your specific contribution."),
  tools: z.array(z.string()).min(1, "Select at least one software or tool."),
});

type FormValues = z.infer<typeof schema>;

const sampleImages = [
  "/images/residence.jpg",
  "/images/tower.jpg",
  "/images/interior.jpg",
  "/images/urban.jpg",
  "/images/landscape.jpg",
  "/images/pavilion.jpg",
  "/images/model.jpg",
  "/images/drawings.jpg",
  "/images/library.jpg",
  "/images/hero-villa.jpg",
];

export default function ProjectEditor() {
  const { id } = useParams<{ id: string }>();
  const isNew = id === "new" || !id;
  const { portfolio, user, saveProject } = useArchi();
  const { toast } = useToast();
  const navigate = useNavigate();
  const fileInput = useRef<HTMLInputElement>(null);

  const existing = portfolio?.projects.find((project) => project.id === id);

  const [images, setImages] = useState<string[]>(existing?.images ?? []);
  const [cover, setCover] = useState<string>(existing?.cover ?? "");
  const [uploadError, setUploadError] = useState<string>();
  const [saveError, setSaveError] = useState<string>();
  const [formError, setFormError] = useState<string>();
  const [optimising, setOptimising] = useState<string | null>(null);
  const [tools, setTools] = useState<string[]>(existing?.tools ?? []);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: existing?.title ?? "",
      category: existing?.category ?? "Residential",
      year: existing?.year ?? new Date().getFullYear(),
      location: existing?.location ?? "",
      summary: existing?.summary ?? "",
      description: existing?.description ?? "",
      concept: existing?.concept ?? "",
      objectives: existing?.objectives?.join("\n") ?? "",
      role: existing?.role ?? "",
      tools: existing?.tools ?? [],
    },
  });

  const summary = watch("summary") ?? "";

  if (!portfolio) return null;
  const activePortfolio = portfolio;

  if (!isNew && !existing) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-xl font-medium">Project not found</h1>
        <p className="mt-2 text-[13px] text-muted">It may have been deleted from this portfolio.</p>
        <Link to="/dashboard/projects" className="mt-5 inline-block font-display text-[12.5px] underline underline-offset-4">
          Back to projects
        </Link>
      </div>
    );
  }

  function toggleTool(tool: string) {
    const next = tools.includes(tool) ? tools.filter((item) => item !== tool) : [...tools, tool];
    setTools(next);
    setValue("tools", next, { shouldValidate: true });
  }

  function addImage(src: string) {
    setImages((prev) => (prev.includes(src) ? prev : [...prev, src]));
    setCover((prev) => prev || src);
  }

  function removeImage(src: string) {
    setImages((prev) => prev.filter((item) => item !== src));
    setCover((prev) => (prev === src ? "" : prev));
  }

  function moveImage(index: number, direction: -1 | 1) {
    setImages((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  async function handleFiles(files: FileList | null) {
    const pending = files ? Array.from(files) : [];
    if (pending.length === 0) return;
    setUploadError(undefined);

    try {
      for (const [index, file] of pending.entries()) {
        if (!file.type.startsWith("image/")) {
          setUploadError("Only image files (JPG, PNG, WebP) can be uploaded.");
          continue;
        }
        if (file.size > 15 * 1024 * 1024) {
          setUploadError(`${file.name} is larger than 15 MB. Resize it and try again.`);
          continue;
        }

        if (!user) {
          setUploadError("Sign in again to upload images.");
          continue;
        }

        setOptimising(
          pending.length === 1 ? "Uploading image…" : `Uploading image ${index + 1} of ${pending.length}…`,
        );
        try {
          addImage(await uploadProjectImage(file, user.id));
        } catch {
          setUploadError(`${file.name} could not be uploaded. Try a different image.`);
        }
      }
    } finally {
      setOptimising(null);
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  function onInvalid(formErrors: FieldErrors<FormValues>) {
    const messages = Object.values(formErrors)
      .map((field) => field?.message)
      .filter((message): message is string => Boolean(message));
    const count = messages.length;
    setFormError(
      count > 1
        ? `${messages[0]} (and ${count - 1} more ${count - 1 === 1 ? "field" : "fields"} to fix above.)`
        : (messages[0] ?? "Check the highlighted fields above before saving."),
    );
  }

  async function persist(values: FormValues, status: Project["status"]) {
    setFormError(undefined);
    if (images.length === 0) {
      setUploadError("Add at least one project image before saving.");
      return;
    }
    const project: Project = {
      id: existing?.id ?? crypto.randomUUID(),
      title: values.title.trim(),
      category: values.category,
      year: values.year,
      location: values.location?.trim() || undefined,
      summary: values.summary.trim(),
      description: values.description.trim(),
      concept: values.concept?.trim() || undefined,
      objectives: values.objectives
        ? values.objectives
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean)
        : undefined,
      tools,
      role: values.role.trim(),
      cover: cover || images[0],
      images,
      status,
    };
    const { error } = await saveProject(activePortfolio.id, project);
    if (error) {
      setSaveError(error);
      return;
    }
    toast(status === "published" ? "Project published to your portfolio" : "Draft saved");
    navigate("/dashboard/projects");
  }

  return (
    <div className="pb-16">
      <Link
        to="/dashboard/projects"
        className="inline-flex items-center gap-2 font-display text-[12px] text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All projects
      </Link>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-stone pb-6">
        <div>
          <p className="eyebrow">{isNew ? "New project" : "Edit project"}</p>
          <h1 className="mt-2 text-display-md font-medium">{isNew ? "Add a project" : existing?.title}</h1>
        </div>
        {existing ? (
          <span className="text-[11.5px] text-muted">
            Status: {existing.status === "published" ? "published" : "draft"}
          </span>
        ) : null}
      </div>

      <form className="mt-8 space-y-12" noValidate>
        {/* BASICS */}
        <section>
          <SectionTitle index="01" title="Project basics" hint="What it is and when you made it." />
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="title">Project title</Label>
              <Input id="title" placeholder="Courtyard House, Bishoftu" {...register("title")} />
              <FieldError message={errors.title?.message} />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Select id="category" {...register("category")}>
                {PROJECT_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Select>
              <FieldError message={errors.category?.message} />
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div>
                <Label htmlFor="year">Year</Label>
                <Input id="year" type="number" min={1990} max={2035} {...register("year")} />
                <FieldError message={errors.year?.message} />
              </div>
              <div>
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="Addis Ababa" {...register("location")} />
              </div>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="role" hint="Required">
                Your contribution
              </Label>
              <Input id="role" placeholder="Concept design, drawings and renders" {...register("role")} />
              <FieldError message={errors.role?.message} />
            </div>
          </div>
        </section>

        {/* NARRATIVE */}
        <section>
          <SectionTitle index="02" title="The story" hint="Be specific. Reviewers care about decisions." />
          <div className="mt-6 space-y-5">
            <div>
              <Label htmlFor="summary" hint={`${summary.length}/240`}>
                Short summary
              </Label>
              <Textarea id="summary" rows={2} placeholder="One sentence that explains the project." {...register("summary")} />
              <FieldError message={errors.summary?.message} />
            </div>
            <div>
              <Label htmlFor="description">Full description</Label>
              <Textarea
                id="description"
                rows={6}
                placeholder="The brief, the site, the decisions you made and why."
                {...register("description")}
              />
              <FieldError message={errors.description?.message} />
            </div>
            <div>
              <Label htmlFor="concept" hint="Optional">
                Concept statement
              </Label>
              <Input id="concept" placeholder="The courtyard is the house." {...register("concept")} />
            </div>
            <div>
              <Label htmlFor="objectives" hint="One per line">
                Design objectives
              </Label>
              <Textarea
                id="objectives"
                rows={3}
                placeholder={"Passive cooling without mechanical systems\nOne sightline from entry to the lake"}
                {...register("objectives")}
              />
            </div>
          </div>
        </section>

        {/* TOOLS */}
        <section>
          <SectionTitle index="03" title="Software & tools" hint="Used to filter portfolios in Explore." />
          <div className="mt-5 flex flex-wrap gap-2">
            {SOFTWARE_OPTIONS.map((tool) => {
              const active = tools.includes(tool);
              return (
                <button
                  key={tool}
                  type="button"
                  onClick={() => toggleTool(tool)}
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
          <FieldError message={errors.tools?.message} />
        </section>

        {/* IMAGES */}
        <section>
          <SectionTitle index="04" title="Images" hint="Drawings, renders and model photographs." />

          <div className="mt-6 border border-dashed border-stone p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center border border-ink/15 text-muted">
                  <ImagePlus className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-[13px] font-medium">Upload project images</p>
                  <p className="text-[11.5px] text-muted">JPG, PNG or WebP · resized to 1800 px and compressed automatically</p>
                </div>
              </div>
              <div>
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(event) => handleFiles(event.target.files)}
                  id="image-upload"
                />
                <Button type="button" variant="outline" onClick={() => fileInput.current?.click()} className="gap-2">
                  <Upload className="h-3.5 w-3.5" />
                  Choose files
                </Button>
              </div>
            </div>

            {optimising ? <p className="mt-5 text-[11.5px] text-muted">{optimising}</p> : null}

            <div className="mt-6 border-t border-stone/80 pt-5">
              <p className="text-[11px] uppercase tracking-[0.12em] text-muted">Or use a sample image</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {sampleImages.map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => addImage(src)}
                    className="h-12 w-16 overflow-hidden border border-transparent opacity-70 transition-all hover:border-ink hover:opacity-100"
                    aria-label="Add sample image"
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <FieldError message={uploadError} />

          <p className="mt-3 text-[11.5px] text-muted">
            Images are compressed to about 150–300 KB each and stored in Supabase Storage.
          </p>

          {images.length > 0 ? (
            <>
              <p className="mt-6 text-[11.5px] text-muted">
                {images.length} {images.length === 1 ? "image" : "images"} · the star marks the cover. Use the arrows to
                reorder.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {images.map((src, index) => (
                  <div key={`${src}-${index}`} className="group relative overflow-hidden border border-stone bg-stone/30">
                    <div className="aspect-[4/3]">
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-ink/80 p-1.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                      <button
                        type="button"
                        onClick={() => setCover(src)}
                        className={cn(
                          "flex h-7 w-7 items-center justify-center border transition-colors",
                          cover === src ? "border-clay bg-clay text-paper" : "border-paper/30 text-paper hover:bg-paper hover:text-ink",
                        )}
                        aria-label={cover === src ? "Cover image" : "Set as cover"}
                      >
                        <Star className={cn("h-3.5 w-3.5", cover === src && "fill-current")} />
                      </button>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => moveImage(index, -1)}
                          disabled={index === 0}
                          className="flex h-7 w-7 items-center justify-center border border-paper/30 text-paper transition-colors hover:bg-paper hover:text-ink disabled:opacity-30"
                          aria-label="Move image earlier"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImage(index, 1)}
                          disabled={index === images.length - 1}
                          className="flex h-7 w-7 items-center justify-center border border-paper/30 text-paper transition-colors hover:bg-paper hover:text-ink disabled:opacity-30"
                          aria-label="Move image later"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeImage(src)}
                          className="flex h-7 w-7 items-center justify-center border border-paper/30 text-paper transition-colors hover:border-clay hover:bg-clay"
                          aria-label="Remove image"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    {cover === src ? (
                      <span className="absolute left-1.5 top-1.5 bg-paper px-2 py-0.5 font-display text-[9px] uppercase tracking-[0.12em]">
                        Cover
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </>
          ) : null}
        </section>

        <div className="sticky bottom-0 -mx-1 flex flex-wrap items-center justify-between gap-3 border-t border-stone bg-paper/95 px-1 py-4 backdrop-blur">
          {saveError ? (
            <p role="alert" className="w-full border border-clay/40 bg-clay/10 px-3 py-2 text-[12px] leading-relaxed text-clay-deep">
              {saveError}
            </p>
          ) : null}
          {formError ? (
            <p role="alert" className="w-full border border-clay/40 bg-clay/10 px-3 py-2 text-[12px] leading-relaxed text-clay-deep">
              {formError}
            </p>
          ) : null}
          <p className="text-[11.5px] text-muted">
            Drafts are private. Published projects appear on your public portfolio immediately.
          </p>
          <div className="flex gap-2">
            <Button type="button" variant="outline" disabled={isSubmitting} onClick={handleSubmit((values) => persist(values, "draft"), onInvalid)}>
              Save draft
            </Button>
            <Button type="button" disabled={isSubmitting} onClick={handleSubmit((values) => persist(values, "published"), onInvalid)}>
              {isSubmitting ? "Saving…" : existing?.status === "published" ? "Update project" : "Publish project"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

function SectionTitle({ index, title, hint }: { index: string; title: string; hint: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-3">
      <div className="flex items-baseline gap-3">
        <span className="font-editorial text-[13px] text-clay">{index}</span>
        <h2 className="font-display text-[16px] font-medium">{title}</h2>
      </div>
      <p className="hidden text-[11.5px] text-muted sm:block">{hint}</p>
    </div>
  );
}
