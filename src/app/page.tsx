import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Camera,
  Check,
  Clapperboard,
  Code2,
  Compass,
  ExternalLink,
  GraduationCap,
  Mail,
  Palette,
  Play,
  Sparkles,
  Video,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { portfolioConfig } from "@/config/portfolio";

const categoryIcons: Record<string, typeof Camera> = {
  "Video & post-production": Clapperboard,
  "Creative & design": Palette,
  "Social & strategy": Compass,
  Tools: Code2,
};

export default function HomePage() {
  const { personal, hero, projects, skills, experience } = portfolioConfig;
  const socials = [
    { label: "GitHub", href: portfolioConfig.social.github },
    { label: "LinkedIn", href: portfolioConfig.social.linkedin },
    { label: "X / Twitter", href: portfolioConfig.social.twitter },
  ].filter((item) => item.href);

  return (
    <>
      <SiteNav />
      <main id="top">
        <section className="hero-section section-wrap">
          <div className="hero-grid container">
            <div className="hero-copy">
              <Reveal className="hero-intro">
                <span className="availability-dot" />
                <span>{hero.kicker}</span>
              </Reveal>
              <div className="hero-heading-wrap">
                {hero.headline.map((line, index) => (
                  <Reveal key={line} delay={index * 0.1}>
                    <h1 className="hero-title">{line}{index === 0 ? <span className="title-period">.</span> : null}</h1>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.2}>
                <p className="hero-description">{hero.note}</p>
              </Reveal>
              <Reveal delay={0.28} className="hero-actions">
                <a className="button button-primary" href="#work">
                  {hero.primaryCta} <ArrowUpRight size={17} />
                </a>
                <a className="button button-quiet" href="#contact">
                  {hero.secondaryCta} <ArrowRight size={16} />
                </a>
              </Reveal>
              <Reveal delay={0.36} className="hero-footnote">
                <span>01 / 05</span>
                <span className="hero-footnote-line" />
                <span>Creative work, with a point of view.</span>
              </Reveal>
            </div>

            <Reveal className="hero-visual" delay={0.12}>
              <div className="hero-image-frame">
                <Image
                  src={"https://images.unsplash.com/photo-1757845524683-611470b2d7ce?auto=format&fit=crop&w=1600&q=90"}
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 48vw"
                  className="cover-image hero-image"
                  unoptimized
                />
                <div className="hero-image-shade" />
                <div className="hero-image-label">
                  <span>IN THE MAKING</span>
                  <span>VISUAL STORIES / 001</span>
                </div>
                <div className="hero-image-stamp"><Sparkles size={16} /> STORY FIRST</div>
              </div>
              <div className="hero-visual-caption">
                <span>Creative thinking. Considered execution.</span>
                <ArrowDownRight size={17} />
              </div>
            </Reveal>
          </div>
          <div className="hero-bottom container">
            <span>Scroll to explore</span>
            <span className="scroll-indicator"><span /></span>
            <span>Based in {personal.location}</span>
          </div>
        </section>

        <section id="about" className="section-wrap about-section">
          <div className="container">
            <SectionHeading
              index="01"
              eyebrow="ABOUT"
              title={portfolioConfig.labels.about}
              description="A curious creative with an eye for the detail and an instinct for the story."
            />
            <div className="about-grid">
              <Reveal className="about-photo-wrap">
                <div className="about-photo">
                  <Image
                    src={personal.photo}
                    alt="Placeholder portrait — replace with Samuel's own professional photograph"
                    fill
                    sizes="(max-width: 760px) 100vw, 38vw"
                    className="cover-image"
                    unoptimized
                  />
                  <span className="photo-note">PORTRAIT / PLACEHOLDER</span>
                </div>
                <div className="about-photo-caption"><span>Currently creating from Nigeria</span><span>06° 31&apos; N</span></div>
              </Reveal>
              <div className="about-copy">
                {personal.about.map((paragraph, index) => (
                  <Reveal key={paragraph} delay={index * 0.08}>
                    <p className="about-paragraph">{paragraph}</p>
                  </Reveal>
                ))}
                <Reveal className="quick-facts" delay={0.16}>
                  <div className="fact-item">
                    <span className="fact-label">Based in</span>
                    <span className="fact-value">{personal.location}</span>
                  </div>
                  <div className="fact-item">
                    <span className="fact-label">Availability</span>
                    <span className="fact-value fact-availability"><span className="availability-dot" />{personal.availability}</span>
                  </div>
                  <div className="fact-item">
                    <span className="fact-label">Current focus</span>
                    <span className="fact-value">{personal.currentFocus}</span>
                  </div>
                </Reveal>
                <Reveal delay={0.2} className="about-links">
                  <a className="text-link" href={personal.resume} download>
                    {portfolioConfig.labels.resume} <ArrowUpRight size={15} />
                  </a>
                  <span className="muted-note">Replace <code>public/resume.pdf</code> with your current résumé.</span>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section-wrap work-section">
          <div className="container">
            <SectionHeading
              index="02"
              eyebrow="PORTFOLIO"
              title={portfolioConfig.labels.work}
              description="A few examples of the formats, ideas and stories I enjoy shaping."
            />
            <div className="project-grid">
              {projects.map((project, index) => (
                <Reveal key={project.title} delay={index * 0.08} className={`project-card ${project.featured ? "project-featured" : ""}`}>
                  <div className="project-image-wrap">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      className="cover-image project-image"
                      unoptimized
                    />
                    <div className="project-image-overlay" />
                    <span className="project-number">0{index + 1}</span>
                    <span className="project-open-icon"><ArrowUpRight size={18} /></span>
                  </div>
                  <div className="project-meta"><span>{project.eyebrow}</span><span>{project.category}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-links">
                    {project.demoUrl ? <a href={project.demoUrl} target="_blank" rel="noreferrer">View project <ExternalLink size={13} /></a> : <span className="case-study-note">Case study link to be added</span>}
                    {project.repoUrl ? <a href={project.repoUrl} target="_blank" rel="noreferrer">Source <ExternalLink size={13} /></a> : null}
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="work-note">
              <span className="work-note-icon"><Play size={13} fill="currentColor" /></span>
              <p>Some entries are concept studies or visual placeholders. Replace the imagery and add approved project links as your public portfolio grows.</p>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="section-wrap skills-section">
          <div className="container">
            <SectionHeading
              index="03"
              eyebrow="CAPABILITIES"
              title={portfolioConfig.labels.skills}
              description="A blend of craft, communication and practical creative tools."
            />
            <div className="skills-grid">
              {Object.entries(skills).map(([category, items], index) => {
                const Icon = categoryIcons[category] ?? Sparkles;
                return (
                  <Reveal key={category} delay={index * 0.07} className="skill-group">
                    <div className="skill-group-top">
                      <span className="skill-icon"><Icon size={19} strokeWidth={1.7} /></span>
                      <span className="skill-group-number">0{index + 1}</span>
                    </div>
                    <h3>{category}</h3>
                    <div className="skill-pills">
                      {items.map((skill) => <span className="skill-pill" key={skill}><Check size={12} />{skill}</span>)}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="experience" className="section-wrap experience-section">
          <div className="container">
            <SectionHeading
              index="04"
              eyebrow="JOURNEY"
              title={portfolioConfig.labels.experience}
              description="The people, projects and learning experiences shaping the work."
            />
            <div className="timeline">
              {experience.map((entry, index) => (
                <Reveal key={`${entry.company}-${entry.role}`} className={`timeline-entry ${index % 2 === 0 ? "timeline-left" : "timeline-right"}`} delay={index * 0.04}>
                  <div className="timeline-marker"><span /></div>
                  <article className="timeline-card">
                    <div className="timeline-card-top">
                      <span className="timeline-type">{entry.kind === "work" ? <BriefcaseBusiness size={13} /> : <GraduationCap size={14} />}{entry.kind === "work" ? "EXPERIENCE" : "EDUCATION"}</span>
                      <span className="timeline-period">{entry.period}</span>
                    </div>
                    <h3>{entry.role}</h3>
                    <div className="timeline-company">{entry.company}{entry.location ? <span> · {entry.location}</span> : null}</div>
                    <ul>
                      {entry.description.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-wrap contact-section">
          <div className="container">
            <div className="contact-panel">
              <div className="contact-content">
                <div className="section-heading-meta"><span className="section-index">05</span><span className="eyebrow">CONTACT</span></div>
                <h2>{portfolioConfig.contact.heading}</h2>
                <p>{portfolioConfig.contact.intro}</p>
                <a className="contact-email" href={`mailto:${personal.email}`}><Mail size={17} />{personal.email}<ArrowUpRight size={15} /></a>
                <div className="contact-socials">
                  {socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}<ArrowUpRight size={13} /></a>)}
                </div>
              </div>
              <div className="contact-form-wrap">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
