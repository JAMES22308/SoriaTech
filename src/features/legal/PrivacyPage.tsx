import { Link } from 'react-router'
import { AlertTriangle } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/layout/PageHero'
import { site } from '@/config/site'

/**
 * PRELIMINARY privacy policy.
 * Written to match what this website actually does today. It must be
 * reviewed by the owner (and ideally a legal adviser) before launch.
 * Items in [square brackets] need the owner's input.
 */
const LAST_UPDATED = '3 December 2026'

export default function PrivacyPage() {
  const contactLine = site.email ? (
    <a href={`mailto:${site.email}`}>{site.email}</a>
  ) : (
    <>
      our <Link to="/contact">contact form</Link> [owner to add a privacy contact email before
      launch]
    </>
  )

  return (
    <>
      <Seo
        title="Privacy Policy"
        path="/privacy"
        description="How Soria Tech collects, uses and protects personal information through this website, under the New Zealand Privacy Act 2020."
      />
      <PageHero eyebrow="Legal" title="Privacy policy" intro={`Last updated ${LAST_UPDATED}.`} />
      <div className="container-st section-y">
        <div className="mx-auto max-w-[68ch]">
          <div
            role="note"
            className="mb-12 flex gap-3 rounded-md border border-[#f5c451]/40 bg-[#f5c451]/5 p-5 text-sm text-fg-2"
          >
            <AlertTriangle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#f5c451]" />
            <p>
              <strong className="text-fg">Preliminary policy, pending review.</strong> This policy
              describes how this website currently works. It requires review by the business owner
              and a legal adviser before publication.
            </p>
          </div>

          <div className="prose-st">
            <p>
              {site.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy
              explains what personal information we collect through this website, why we collect it
              and how we look after it, in line with the New Zealand Privacy Act 2020 and its
              Information Privacy Principles.
            </p>

            <h2>Information we collect</h2>
            <p>
              We only collect personal information that you choose to give us through the enquiry
              form:
            </p>
            <ul>
              <li>your full name and, optionally, your business name</li>
              <li>your email address</li>
              <li>
                the service you are interested in, an optional budget range and your project
                description
              </li>
            </ul>
            <p>
              Please do not include sensitive personal information (such as health or financial
              details) in your message.
            </p>

            <h2>Information we do not collect</h2>
            <ul>
              <li>This website does not use analytics, advertising or tracking tools.</li>
              <li>This website does not set cookies.</li>
              <li>
                Fonts and images are served from this website, so your browser does not contact
                third-party font or content services when you visit.
              </li>
            </ul>
            <p>
              Like all websites, our hosting provider [owner to confirm, e.g. Vercel] may record
              standard technical information, such as IP addresses, in server logs for security and
              reliability.
            </p>

            <h2>How we use your information</h2>
            <p>
              We use the information you provide only to respond to your enquiry and, if you become
              a client, to communicate with you about your project. We do not sell or rent your
              information, and we do not add you to marketing lists without your permission.
            </p>

            <h2>How your enquiry is delivered</h2>
            <p>
              When online enquiries are connected, the form sends your details securely (encrypted
              in transit) to our server, which forwards them to us by email using [owner to confirm
              email delivery provider, e.g. Resend]. That provider processes the information on our
              behalf and may store it outside New Zealand.
            </p>

            <h2>Storage and security</h2>
            <p>
              We take reasonable steps to protect your information from loss, misuse and
              unauthorised access. We keep enquiries only as long as needed to respond and for our
              business records [owner to confirm retention period].
            </p>

            <h2>Your rights</h2>
            <p>
              You can ask to see the personal information we hold about you and ask us to correct
              it. You may also complain to the{' '}
              <a href="https://www.privacy.org.nz/" target="_blank" rel="noopener noreferrer">
                Office of the Privacy Commissioner
              </a>{' '}
              if you have concerns about how we handle your information.
            </p>

            <h2>Contact us</h2>
            <p>For privacy questions or requests, please contact us via {contactLine}.</p>

            <h2>Changes to this policy</h2>
            <p>
              We will update this page if our practices change. The date at the top shows the latest
              version.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
