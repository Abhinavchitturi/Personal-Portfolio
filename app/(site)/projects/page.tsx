import { getProjects } from "@/lib/queries";
import { SplitWords, Reveal } from "@/components/site/Motion";
import { ProjectsExplorer } from "@/components/site/ProjectsExplorer";

export const dynamic = "force-dynamic";
export const metadata = { title: "Work" };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-40 md:px-6 md:pt-52">
      <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Index · {projects.length} projects</p>
      <h1 className="text-[18vw] font-semibold leading-[0.82] tracking-[-0.065em] md:text-[12vw]">
        <SplitWords text="Selected" immediate /> <br />
        <SplitWords text="work" immediate delay={0.12} wordClassName="font-serif font-normal italic text-volt" />
        <span className="align-top font-mono text-[3vw] font-normal tracking-normal text-mute md:text-[1.6vw]">({projects.length})</span>
      </h1>
      <Reveal delay={0.3}>
        <p className="mb-20 mt-10 max-w-lg text-lg text-mute">
          Personal builds, college projects and everything in between. Filter by type, or switch to the grid.
        </p>
      </Reveal>
      <ProjectsExplorer projects={projects} />
    </div>
  );
}
