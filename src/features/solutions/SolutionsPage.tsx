import { Link } from 'react-router'
import { FlaskConical } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/layout/PageHero'
import { ContactCta } from '@/components/layout/ContactCta'
import { Reveal, RevealItem } from '@/components/motion/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { solutions } from '@/content/solutions'
import { serviceTitle } from '@/content/services'
import { DocumentSimulation } from './DocumentSimulation'
import { WorkflowVisualiser } from './WorkflowVisualiser'

export default function SolutionsPage() {
  return (
    <>
      <Seo
        title="Solutions"
        path="/solutions"
        description="Business process automation, intelligent document processing and secure AI solutions for real business challenges in New Zealand."
      />
      <PageHero
        eyebrow="Solutions"
        title="Start with the problem. We will engineer the solution."
        intro="These are the challenges we hear most often. Each one has a practical answer that combines software, AI and automation."
      />

      <section aria-labelledby="workflow-title" className="section-y">
        <div className="container-st">
          <SectionHeading
            id="workflow-title"
            eyebrow="See the difference"
            title="From manual effort to intelligent workflow."
            intro="A typical document-handling process, before and after intelligent automation. Switch between the two views."
          />
          <Reveal className="mt-12">
            <WorkflowVisualiser />
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="challenges-title"
        className="border-t border-line-soft bg-bg-2 section-y"
      >
        <div className="container-st">
          <SectionHeading
            id="challenges-title"
            eyebrow="Common challenges"
            title="Problems we help solve."
          />
          <Reveal
            staggerChildren
            as="ul"
            className="mt-12 divide-y divide-line border-y border-line"
          >
            {solutions.map((s) => {
              const Icon = s.icon
              return (
                <RevealItem
                  as="li"
                  key={s.id}
                  className="grid gap-5 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:gap-12"
                >
                  <div className="flex gap-4">
                    <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                    <div>
                      <h3 className="font-display text-xl font-semibold">{s.problem}</h3>
                      <p className="mt-2 text-fg-2">{s.description}</p>
                    </div>
                  </div>
                  <div className="pl-9 lg:pl-0">
                    <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-fg-3 uppercase">
                      Our approach
                    </p>
                    <p className="mt-2 text-fg">{s.approach}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2 pl-9 lg:max-w-56 lg:flex-col lg:items-start lg:pl-0">
                    {s.services.map((slug) => (
                      <li key={slug}>
                        <Link
                          to={`/services/${slug}`}
                          className="text-sm text-accent hover:underline"
                        >
                          {serviceTitle(slug)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </RevealItem>
              )
            })}
          </Reveal>
        </div>
      </section>
      <section
        aria-labelledby="simulation-title"
        className="border-t border-line-soft bg-bg-2 section-y"
      >
        <div className="container-st">
          <SectionHeading
            id="simulation-title"
            eyebrow="Interactive simulation"
            title="Watch a document move through an intelligent workflow."
            intro="Run the simulation to see how an incoming document can be read, checked and routed for approval."
          />
          <Reveal className="mt-12 rounded-lg border border-line bg-surface/40 p-4 sm:p-6">
            <p className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-wide text-fg-3 uppercase">
              <FlaskConical aria-hidden="true" className="size-3.5 text-accent" />
              Simulation · scripted for illustration · not a live AI system
            </p>
            <div className="mt-6">
              <DocumentSimulation />
            </div>
          </Reveal>
        </div>
      </section>
      <ContactCta title="Recognise one of these?" />
    </>
  )
}
