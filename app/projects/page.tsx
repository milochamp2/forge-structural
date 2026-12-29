"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import s from "./projects.module.css";
const sets = [
  {
    title: "Residential structural steel",
    label: "RESIDENTIAL / INSTALLATION",
    description:
      "Steel beams and columns integrated with timber framing. Site photographs show beam connections, steel-to-timber interfaces and installation progress.",
    images: [
      "/images/752fddda-a4be-4598-8f09-d5a43f38c296-residential-1.jpeg",
      "/images/e4068a78-c424-4fbc-9b8d-965c27aa2d52-residential-2.jpeg",
      "/images/8c816ef9-6cbe-4903-b5aa-abd14e8f42ae-residential-3.jpeg",
      "/images/744ea5a7-5ea0-4ccf-aac0-99ab15dea5d1-residential-4.jpeg",
      "/images/c244c459-7b51-4df8-a1fa-c47a9d911f66-residential-5.jpeg",
      "/images/bf04e60b-cf90-4dbf-83b6-72a8c0c1fc43-residential-6.jpeg",
      "/images/7b63d704-f443-49b6-a0c0-5ef0ae0b9f2f-residential-7.jpeg",
      "/images/cc095550-d1b2-4553-9afe-d04bb6787d0a-residential-8.jpeg",
      "/images/884f4108-2f24-43cd-8d14-cad3cdf57408-residential-9.jpeg",
      "/images/92b6f72c-97e6-4a9c-ac18-4f1154035446-residential-10.jpeg",
    ],
  },
  {
    title: "Architectural steel",
    label: "ARCHITECTURAL / CUSTOM STEEL",
    description:
      "Curved and straight steel members, custom connections and integration with timber framing. Selected site photographs.",
    images: [
      "/images/33609ff1-46ee-4440-bd26-3c336c482c41-steel-portfolio-1.jpeg",
      "/images/0d9cfe6a-f208-4030-b736-d948866ba687-steel-portfolio-2.jpeg",
      "/images/3dd805d6-186e-484f-bd4e-94b28b2f174b-steel-portfolio-3.jpeg",
    ],
  },
  {
    title: "Galvanised structural steel",
    label: "EXTERNAL / GALVANISED STEEL",
    description:
      "External steel posts, beams and framed openings, with site photographs of connections and integration into residential construction.",
    images: [
      "/images/d88993a9-9f61-4389-93d5-6a7ab363def7-steel-portfolio-4.jpeg",
      "/images/f0722469-964d-4471-9a28-d8a3e851ee0f-steel-portfolio-5.jpeg",
      "/images/1453ad29-78b7-40ab-9433-99bfd5952ce3-steel-portfolio-6.jpeg",
      "/images/b9042643-b17f-4ca9-8078-564a308f322a-steel-portfolio-7.jpeg",
      "/images/052a2533-7f96-4760-8989-a6836aca3767-steel-portfolio-8.jpeg",
      "/images/4db0cfbc-dc4e-4ba6-aa54-3b84a82d1cc7-steel-portfolio-9.jpeg",
    ],
  },
];
export default function Projects() {
  const [active, setActive] = useState<{ group: number; index: number } | null>(
    null,
  );
  const images = active === null ? [] : sets[active.group].images;
  useEffect(() => {
    if (active === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight")
        setActive((a) =>
          a === null
            ? null
            : { ...a, index: (a.index + 1) % sets[a.group].images.length },
        );
      if (e.key === "ArrowLeft")
        setActive((a) =>
          a === null
            ? null
            : {
                ...a,
                index:
                  (a.index + sets[a.group].images.length - 1) %
                  sets[a.group].images.length,
              },
        );
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [active]);
  return (
    <main className={s.page}>
      <title>Projects | Forge Structural</title>
      <header>
        <Link href="/">
          <img
            className={s.brandImage}
            src="/images/dbaf8253-b92c-47e7-b51f-8d6a7885a952-forge-original-logo.jpeg"
            alt="Forge Structural — Detail, Fabricate, Supply, Install"
          />
        </Link>
        <Link href="/#quote">Request a quote ↗</Link>
      </header>
      <section className={s.intro}>
        <Link href="/">← Home</Link>
        <p>FORGE / PROJECT PORTFOLIO</p>
        <h1>
          REAL STEEL.
          <br />
          REAL PROJECTS.
        </h1>
        <div>
          Structural steel installation photography from our project portfolio.
        </div>
      </section>
      {sets.map((g, group) => (
        <section className={s.content} key={g.title}>
          <div className={s.label}>{g.label}</div>
          <h2>{g.title}</h2>
          <p>{g.description}</p>
          <button
            className={s.cover}
            onClick={() => setActive({ group, index: 0 })}
          >
            <Image
              width={1600}
              height={1200}
              sizes="(max-width: 1500px) 86vw, 1290px"
              src={g.images[0]}
              alt={g.title + " site photograph"}
            />
            <span>Explore gallery · {g.images.length} photos ↗</span>
          </button>
          <div className={s.gallery}>
            {g.images.map((url, index) => (
              <button
                key={url}
                onClick={() => setActive({ group, index })}
                aria-label={"Open site photograph " + (index + 1)}
              >
                <Image
                  width={640}
                  height={480}
                  sizes="(max-width: 700px) 43vw, 320px"
                  src={url}
                  alt={g.title + ", view " + (index + 1)}
                />
              </button>
            ))}
          </div>
          <Link className={s.cta} href="/#quote">
            Discuss your steel project ↗
          </Link>
        </section>
      ))}
      {active !== null && (
        <div
          className={s.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Project photography"
          onClick={() => setActive(null)}
        >
          <button
            autoFocus
            className={s.close}
            onClick={() => setActive(null)}
            aria-label="Close gallery"
          >
            ×
          </button>
          <button
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setActive({
                ...active,
                index: (active.index + images.length - 1) % images.length,
              });
            }}
          >
            ‹
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <Image
              key={images[active.index]}
              width={1600}
              height={1200}
              sizes="85vw"
              loading="eager"
              src={images[active.index]}
              alt={
                sets[active.group].title + " photograph " + (active.index + 1)
              }
            />
            <figcaption>
              {active.index + 1} / {images.length}
            </figcaption>
          </figure>
          <button
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setActive({
                ...active,
                index: (active.index + 1) % images.length,
              });
            }}
          >
            ›
          </button>
        </div>
      )}
    </main>
  );
}
