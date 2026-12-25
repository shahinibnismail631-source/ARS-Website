/* eslint-disable @next/next/no-img-element -- these pictures are drawn while building, not shown on a page */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getProject, projectCategories, projects } from "@/data/projects";
import { pages, type PageKey } from "@/data/seo";
import { brandColors, site } from "@/data/site";

/** Pictures for shared links: /social/home.png, /social/seo.png, /social/project-kiyado.png and the square logo. */
export const dynamic = "force-static";
export const dynamicParams = false;

const PROJECT = "project-";
const steps = [14, 26, 41, 62, 100];
const { purple, lime } = brandColors;

export function generateStaticParams() {
  const names = ["logo", ...Object.keys(pages), ...projects.map(({ slug }) => PROJECT + slug)];
  return names.map((name) => ({ file: `${name}.png` }));
}

const inPublic = (path: string) => join(process.cwd(), "public", path);

/** The drawing library cannot read WebP, so artwork is converted first. */
async function artwork(path: string, width: number, height: number) {
  const image = await sharp(inPublic(path))
    .resize(width, height, { fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer({ resolveWithObject: true });
  return {
    src: `data:image/png;base64,${image.data.toString("base64")}`,
    width: image.info.width,
    height: image.info.height,
  };
}

function Bars({ width, height, gap }: { width: number; height: number; gap: number }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", width, height, gap }}>
      {steps.map((step, index) => (
        <div
          key={step}
          style={{
            flex: 1,
            height: `${step}%`,
            background: index === steps.length - 1 ? lime : purple,
          }}
        />
      ))}
    </div>
  );
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const name = (await params).file.replace(/\.png$/, "");
  const fonts = [
    {
      name: "Inter",
      data: await readFile(inPublic("fonts/Inter/static/Inter_24pt-Bold.ttf")),
      weight: 700 as const,
      style: "normal" as const,
    },
  ];

  if (name === "logo") {
    return new ImageResponse(
      (
        <div style={{ display: "flex", width: "100%", height: "100%", background: "#000", alignItems: "center", justifyContent: "center" }}>
          <Bars width={320} height={320} gap={18} />
        </div>
      ),
      { width: 512, height: 512, fonts },
    );
  }

  const project = name.startsWith(PROJECT) ? getProject(name.slice(PROJECT.length)) : undefined;
  const page = project ? undefined : pages[name as PageKey];
  if (!project && !page) return new Response("Not found", { status: 404 });

  const title = project?.title ?? page!.card;
  const label = project ? projectCategories(project)[0].label : site.owner;
  const cover = project ? project.cover : name === "about" ? site.portrait : null;
  const art = cover ? await artwork(cover, 500, 500) : null;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: 64,
          gap: 48,
          alignItems: "center",
          justifyContent: "space-between",
          background: "linear-gradient(120deg, #000 45%, #2A1450 100%)",
          color: "#fff",
          fontFamily: "Inter",
          fontWeight: 700,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34 }}>
            <Bars width={46} height={42} gap={4} />
            {site.name}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", color: lime, fontSize: 30 }}>{label}</div>
            <div style={{ display: "flex", fontSize: title.length > 26 ? 66 : 78, lineHeight: 1.05, letterSpacing: "-0.035em" }}>
              {title}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "rgba(255,255,255,.8)" }}>{site.domain}</div>
        </div>
        {art ? (
          <img src={art.src} width={art.width} height={art.height} alt="" style={{ borderRadius: 12 }} />
        ) : (
          <Bars width={400} height={470} gap={16} />
        )}
      </div>
    ),
    { width: 1200, height: 630, fonts },
  );
}
