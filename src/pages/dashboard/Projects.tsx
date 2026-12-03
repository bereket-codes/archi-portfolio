import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, Layers, Pencil, Plus, Trash2 } from "lucide-react";
import { useArchi } from "@/lib/store";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge, EmptyState } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/toast";

export default function Projects() {
  const { portfolio, deleteProject } = useArchi();
  const { toast } = useToast();
  const [confirmId, setConfirmId] = useState<string | null>(null);

  if (!portfolio) return null;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Project management</p>
          <h1 className="mt-2 text-display-md font-medium">Your projects</h1>
          <p className="mt-3 max-w-lg text-[13.5px] leading-relaxed text-muted">
            {portfolio.projects.length === 0
              ? "Add the work you want to be judged on. Drafts stay hidden until you publish them."
              : `${portfolio.projects.length} ${portfolio.projects.length === 1 ? "project" : "projects"} in your portfolio. Drag order and covers are managed in the editor.`}
          </p>
        </div>
        <ButtonLink to="/dashboard/projects/new" className="gap-2">
          <Plus className="h-4 w-4" />
          Add project
        </ButtonLink>
      </div>

      <div className="mt-10">
        {portfolio.projects.length === 0 ? (
          <EmptyState
            title="No projects yet"
            description="Start with a final-year project or a competition entry. Upload the cover image and write what you contributed."
            icon={<Layers className="h-7 w-7" />}
            action={
              <ButtonLink to="/dashboard/projects/new" className="gap-2">
                <Plus className="h-4 w-4" />
                Create a project
              </ButtonLink>
            }
          />
        ) : (
          <ul className="space-y-3">
            {portfolio.projects.map((project) => (
              <li key={project.id} className="border border-stone bg-paper">
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                  <div className="h-24 w-full overflow-hidden bg-stone sm:h-20 sm:w-28 sm:shrink-0">
                    <img src={project.cover} alt="" className="h-full w-full object-cover" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-[15px] font-medium">{project.title}</h2>
                      <Badge tone={project.status === "published" ? "clay" : "stone"}>
                        {project.status === "published" ? "Published" : "Draft"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-[12px] text-muted">
                      {project.category} · {project.year}
                      {project.location ? ` · ${project.location}` : ""}
                    </p>
                    <p className="mt-2 line-clamp-1 max-w-xl text-[12.5px] text-ink/60">{project.summary}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {project.status === "published" ? (
                      <Link
                        to={`/portfolio/${portfolio.slug}`}
                        className="flex h-9 w-9 items-center justify-center border border-ink/15 text-ink/70 transition-colors hover:border-ink hover:text-ink"
                        aria-label={`View ${project.title} on your public portfolio`}
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                    ) : null}
                    <Link
                      to={`/dashboard/projects/${project.id}/edit`}
                      className="flex h-9 items-center gap-1.5 border border-ink/15 px-3 font-display text-[12px] text-ink/80 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => setConfirmId(project.id)}
                      className="flex h-9 w-9 items-center justify-center border border-ink/15 text-ink/60 transition-colors hover:border-clay hover:text-clay-deep"
                      aria-label={`Delete ${project.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {confirmId === project.id ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone bg-clay/5 px-4 py-3">
                    <p className="text-[12.5px] text-ink/75">
                      Delete <span className="font-medium">{project.title}</span>? This cannot be undone.
                    </p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="ghost" onClick={() => setConfirmId(null)}>
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => {
                          deleteProject(portfolio.id, project.id);
                          setConfirmId(null);
                          toast("Project deleted");
                        }}
                      >
                        Delete project
                      </Button>
                    </div>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
