import Image from "next/image";
import { CopyEmail } from "@/components/CopyEmail";
import { DemoVideo } from "@/components/DemoVideo";
import { withBasePath } from "@/lib/basePath";
import { building, links, profile } from "@/lib/content";

export default function Home() {
  return (
    <div className="page">
      <main className="flex flex-col gap-24">
        <header className="reveal">
          <div className="avatar">
            <Image
              src={withBasePath("/images/profile.webp")}
              alt={profile.name}
              width={1000}
              height={1006}
              priority
            />
          </div>
          <h1 className="mt-3">{profile.name}</h1>
          <p className="text-muted">{profile.role}</p>
        </header>

        <section className="reveal" aria-label="About">
          <p className="text-soft">{profile.intro}</p>
          <p className="mt-8 flex items-center gap-2 text-soft">
            <span className="status-dot" aria-hidden />
            {profile.status}
          </p>
          <div className="mt-8">
            <CopyEmail email={profile.email} />
          </div>
        </section>

        <section className="reveal">
          <h2 className="text-muted">Building</h2>
          <div className="mt-5">
            <DemoVideo
              webm={withBasePath("/videos/scheduling-platform.webm")}
              mp4={withBasePath("/videos/scheduling-platform.mp4")}
              poster={withBasePath("/videos/scheduling-platform-poster.webp")}
              label="Demo of booking an appointment in the app"
            />
          </div>
          <div className="mt-2.5 flex justify-between gap-4">
            <h3>{building.title}</h3>
            <p className="text-muted">{building.note}</p>
          </div>
          <p className="mt-2 text-muted">{building.description}</p>
        </section>
      </main>

      <footer className="reveal mt-24 flex items-center justify-between border-t border-line pt-6 text-muted">
        <p>© {new Date().getFullYear()}</p>
        <div className="flex gap-2">
          <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-link">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-link">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden>
              <path d="M14.8 0H1.2C.5 0 0 .5 0 1.2v13.6c0 .7.5 1.2 1.2 1.2h13.6c.7 0 1.2-.5 1.2-1.2V1.2c0-.7-.5-1.2-1.2-1.2ZM4.7 13.6H2.4V6h2.3v7.6ZM3.6 5a1.4 1.4 0 1 1 0-2.7 1.4 1.4 0 0 1 0 2.7Zm10 8.6h-2.3V9.9c0-.9 0-2-1.2-2s-1.4.9-1.4 1.9v3.8H6.3V6h2.3v1c.3-.6 1.1-1.2 2.2-1.2 2.4 0 2.8 1.6 2.8 3.6v4.2Z" />
            </svg>
          </a>
        </div>
      </footer>

      <div className="edge-blur" aria-hidden />
    </div>
  );
}
