"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { uploadPlan } from "./uploadPlan";
import { planFileRules } from "./planFileRules";
import s from "./_index.module.css";
const services = [
  [
    "01",
    "Detail",
    "3D modelling, shop drawings, connection details, material take-offs and post set-outs.",
  ],
  [
    "02",
    "Fabricate",
    "Cutting, drilling, welding and preparation to approved project documentation.",
  ],
  [
    "03",
    "Supply",
    "Structural beams, posts, plates and coordinated steel packages.",
  ],
  [
    "04",
    "Install",
    "Site erection, crane coordination and rigging to suit your project.",
  ],
];
export default function Home() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [plans, setPlans] = useState<File[]>([]);
  const [planError, setPlanError] = useState("");
  const addPlans = (picked: File[]) => {
    const next = [...plans];
    let problem = "";
    for (const f of picked) {
      const bad = planFileRules.check(f);
      if (bad) {
        problem = bad;
        continue;
      }
      if (next.some((p) => p.name === f.name && p.size === f.size)) continue;
      if (next.length >= planFileRules.maxFiles) {
        problem = "You can attach up to 5 files.";
        break;
      }
      next.push(f);
    }
    setPlans(next);
    setPlanError(problem);
  };
  return (
    <main className={s.site}>
      <title>Forge Structural | Structural Steel Solutions</title>
      <meta
        name="description"
        content="Structural steel detailing, fabrication, supply and installation in Victoria."
      />
      <header className={s.header}>
        <a href="#home" className={s.logo}>
          <img
            className={s.brandImage}
            src="/images/dbaf8253-b92c-47e7-b51f-8d6a7885a952-forge-original-logo.jpeg"
            alt="Forge Structural — Detail, Fabricate, Supply, Install"
          />
        </a>
        <nav>
          <a href="#services">Services</a>
          <a href="#process">Our process</a>
          <Link href="/projects">Projects</Link>
          <a href="#about">Workshop</a>
        </nav>
        <a className={s.cta} href="#quote">
          Request a quote ↗
        </a>
      </header>
      <div className={s.quickNav}>
        <a href="#services">Services</a>
        <Link href="/projects">Full portfolio ↗</Link>
        <a href="#about">Workshop</a>
      </div>
      <section id="home" className={s.hero}>
        <div className={s.inner}>
          <div className={s.eyebrow}>STRUCTURAL STEEL / VICTORIA</div>
          <h1>
            STRENGTH IN
            <br />
            EVERY <em>CONNECTION.</em>
          </h1>
          <p>
            From the first detail to the final lift. One coordinated structural
            steel solution for builders and construction professionals.
          </p>
          <div className={s.actions}>
            <a className={s.cta} href="#quote">
              Start your project ↗
            </a>
            <Link className={s.outline} href="/projects">
              View full portfolio ↗
            </Link>
          </div>
        </div>
        <small className={s.note}>BURWOOD · LIFT SHAFT INSTALLATION</small>
      </section>
      <div className={s.strip}>
        {services.map((x) => (
          <span key={x[0]}>
            <b>{x[0]}</b> {x[1].toUpperCase()}
          </span>
        ))}
      </div>
      <section id="services" className={s.section}>
        <div className={s.eyebrow}>01 / WHAT WE DO</div>
        <h2>BUILT AROUND YOUR PROJECT.</h2>
        <p className={s.lead}>
          A complete steel package, or the individual services you need.
        </p>
        <div className={s.cards}>
          {services.map((x) => (
            <article key={x[0]}>
              <span>{x[0]} /</span>
              <h3>{x[1]}</h3>
              <p>{x[2]}</p>
              <a href="#quote">Discuss your requirements ↗</a>
            </article>
          ))}
        </div>
      </section>
      <section id="about" className={s.split}>
        <div className={s.workshop}>
          <Image
            width={1672}
            height={941}
            sizes="(max-width: 850px) 100vw, 50vw"
            src="/images/04200cc5-dc60-49df-a230-353f05d422c1-forge-workshop-concept.png"
            alt="Proposed Forge Structural workshop layout"
          />
          <span>PROPOSED WORKSHOP DESIGN</span>
        </div>
        <div className={s.dark}>
          <div className={s.eyebrow}>02 / OUR WORKSHOP</div>
          <h2>BUILT FOR PRECISION.</h2>
          <p>
            Our approach connects detailing, fabrication, supply and
            installation so that every stage is planned around approved
            documentation and site requirements.
          </p>
          <a className={s.cta} href="#quote">
            Work with us ↗
          </a>
          <small>Workshop concept render — proposed fit-out</small>
        </div>
      </section>
      <section id="process" className={s.section}>
        <div className={s.eyebrow}>03 / HOW WE WORK</div>
        <h2>FROM PLANS TO SITE.</h2>
        <div className={s.steps}>
          {[
            "Send plans & scope",
            "Quotation & acceptance",
            "Detailing & approval",
            "Fabrication & preparation",
            "Delivery & installation",
            "Completion & handover",
          ].map((x, i) => (
            <div key={x}>
              <b>0{i + 1}</b>
              <p>{x}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="projects" className={s.projects}>
        <div className={s.eyebrow}>04 / PROJECT PORTFOLIO</div>
        <h2>STEEL FOR THE BUILT ENVIRONMENT.</h2>
        <p>
          Explore real project photography across residential, architectural and
          galvanised structural steel installations.
        </p>
        <div className={s.projectGrid}>
          {[
            [
              "Residential steel",
              "/images/58bf1319-5f51-48e0-9972-17804e862b70-forge-lift-shaft.jpeg",
            ],
            [
              "Architectural steel",
              "/images/33609ff1-46ee-4440-bd26-3c336c482c41-steel-portfolio-1.jpeg",
            ],
            [
              "Galvanised steel",
              "/images/d88993a9-9f61-4389-93d5-6a7ab363def7-steel-portfolio-4.jpeg",
            ],
          ].map(([name, img]) => (
            <Link key={name} href="/projects">
              <Image
                src={img}
                alt={name + " site photograph"}
                width={800}
                height={600}
                sizes="(max-width: 600px) 86vw, 29vw"
              />
              <span>{name} ↗</span>
            </Link>
          ))}
        </div>
        <Link className={s.cta} href="/projects">
          Explore full project portfolio ↗
        </Link>
      </section>
      <section id="quote" className={s.section}>
        <div className={s.eyebrow}>05 / START A CONVERSATION</div>
        <h2>LET'S BUILD SOMETHING.</h2>
        <p className={s.lead}>Tell us about your steel requirements.</p>
        <div style={{ margin: "20px 0 28px", lineHeight: 1.65 }}>
          <strong style={{ fontSize: "22px" }}>Jarrod Bayliss</strong>
          <div>Owner / Manager</div>
          <div>
            <a href="tel:+61409732117">0409 732 117</a>
          </div>
          <div>
            <a
              href="mailto:jarrod@forgestructural.com.au"
              style={{ overflowWrap: "anywhere" }}
            >
              jarrod@forgestructural.com.au
            </a>
          </div>
          <div>
            Factory 1, 59A Hunter Road
            <br />
            Wandin North VIC 3139
          </div>
        </div>
        <form
          className={s.form}
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setStatus("");
            const form = e.currentTarget;
            const fields = Object.fromEntries(new FormData(form));
            try {
              const fileIds: string[] = [];
              for (const [i, plan] of plans.entries()) {
                setStatus(`Uploading plan ${i + 1} of ${plans.length}…`);
                try {
                  fileIds.push(await uploadPlan(plan));
                } catch (err) {
                  console.error(err);
                  throw Error(
                    `${plan.name} didn't upload. Try again, or remove it and submit without it.`,
                  );
                }
              }
              setStatus("");
              const r = await fetch("/api/enquiry", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...fields, fileIds }),
              });
              const data = await r.json();
              if (!r.ok) throw Error(data.error || "Submission failed");
              setStatus("Enquiry received. Reference: " + data.reference);
              form.reset();
              setPlans([]);
              setPlanError("");
            } catch (err) {
              setStatus(
                err instanceof Error &&
                  !(err instanceof TypeError) &&
                  !(err instanceof SyntaxError)
                  ? err.message
                  : "Submission unavailable. Please try again later.",
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          {[
            ["Name", "name"],
            ["Company", "company"],
            ["Email", "email"],
            ["Phone", "phone"],
            ["Project suburb", "suburb"],
          ].map(([label, name]) => (
            <label key={name}>
              {label}
              <input
                name={name}
                required={["name", "email", "suburb"].includes(name)}
                type={
                  name === "email" ? "email" : name === "phone" ? "tel" : "text"
                }
                maxLength={200}
              />
            </label>
          ))}
          <label>
            Service
            <select name="service">
              {[
                "Full steel package",
                "Detailing",
                "Fabrication",
                "Supply",
                "Installation",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className={s.full}>
            Project requirements
            <textarea required name="details" rows={5} maxLength={4000} />
          </label>
          <div className={`${s.full} ${s.plans}`}>
            <label htmlFor="plan-files">Plans and drawings (optional)</label>
            <p>Up to 5 files, 50 MB each. PDF, DWG, DXF, JPG, PNG or HEIC.</p>
            <input
              id="plan-files"
              type="file"
              multiple
              accept=".pdf,.dwg,.dxf,.jpg,.jpeg,.png,.heic"
              disabled={busy}
              onChange={(e) => {
                addPlans(Array.from(e.target.files ?? []));
                e.target.value = "";
              }}
            />
            {plans.length > 0 && (
              <ul>
                {plans.map((p, i) => (
                  <li key={p.name + p.size}>
                    <span>{p.name}</span>
                    <button
                      type="button"
                      disabled={busy}
                      aria-label={`Remove ${p.name}`}
                      onClick={() => setPlans(plans.filter((_, n) => n !== i))}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {planError && (
              <p role="alert" className={s.planError}>
                {planError}
              </p>
            )}
          </div>
          <label className={s.full}>
            <span>
              <input type="checkbox" name="consent" value="yes" required /> I
              agree to be contacted about this enquiry.
            </span>
          </label>
          <button className={s.cta} disabled={busy}>
            {busy ? "Submitting…" : "Submit enquiry ↗"}
          </button>
          <p role="status">{status}</p>
        </form>
      </section>
      <footer className={s.footer}>
        <a href="#home" className={s.logo}>
          <img
            className={s.brandImage}
            src="/images/dbaf8253-b92c-47e7-b51f-8d6a7885a952-forge-original-logo.jpeg"
            alt="Forge Structural — Detail, Fabricate, Supply, Install"
          />
        </a>
        <div>
          Detail / Fabricate / Supply / Install
          <br />
          Factory 1, 59A Hunter Road
          <br />
          Wandin North VIC 3139
        </div>
        <div>
          <strong>Jarrod Bayliss</strong>
          <br />
          Owner / Manager
          <br />
          <a href="tel:+61409732117">0409 732 117</a>
          <br />
          <a
            href="mailto:jarrod@forgestructural.com.au"
            style={{ overflowWrap: "anywhere" }}
          >
            jarrod@forgestructural.com.au
          </a>
        </div>
        <div>
          <Link href="/projects">Full portfolio</Link> ·{" "}
          <a href="#quote">Contact</a>
          <p>
            {process.env.NEXT_PUBLIC_SHOW_PREVIEW === "true"
              ? "Development preview · Launch pending."
              : null}
          </p>
        </div>
      </footer>
    </main>
  );
}
