import { Seo } from '@/components/seo/Seo'
import { ContactCta } from '@/components/layout/ContactCta'
import { site } from '@/config/site'
import { organisationJsonLd } from '@/lib/seo'
import { Principles } from './Principles'
import { ProcessPipeline } from './ProcessPipeline'
import { ServicesStudio } from './ServicesStudio'
// Capability demo (Workflow Studio): hidden while it's redesigned. Uncomment
// this import and <WorkflowStudio /> below to bring it back.
// import { WorkflowStudio } from './studio/WorkflowStudio'
import { HeroSection } from './hero/HeroSection'
// Previous hero (interactive AI-workspace node graph). Swap <HeroSection />
// below for <HeroWorkspace /> and uncomment this import to bring it back.
// import { HeroWorkspace } from './workspace/HeroWorkspace'

export default function HomePage() {
  return (
    <>
      <Seo
        path="/"
        description="Soria Tech engineers custom software, artificial intelligence and intelligent business automation for New Zealand organisations. Intelligent technology. Real business impact."
        jsonLd={{ ...organisationJsonLd(), '@id': `${site.url}/#organisation` }}
      />
      <HeroSection />
      {/* <HeroWorkspace /> */}
      <ServicesStudio />
      {/* <WorkflowStudio /> */}
      <ProcessPipeline />
      <Principles />
      <ContactCta />
    </>
  )
}
