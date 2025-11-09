import TopThumbnails from '../components/TopThumbnails'
import Hero from '../components/Hero'
import dynamic from 'next/dynamic'
const ContactForm = dynamic(() => import('../components/ContactForm.client'), { ssr: false })

export default function Page() {
  return (
    <div className="page-root">
      <div className="outer-frame" role="main" aria-labelledby="homepage-title">
        <header className="homepage-title" id="homepage-title">Homepage</header>

        <TopThumbnails />

        <section className="main-grid" aria-label="Main content">
          <div className="left-col">
            <Hero />
          </div>

          <aside className="right-col" aria-labelledby="contact-heading">
            <div className="contact-card">
              <h3 id="contact-heading">Contact Us</h3>
              <p className="muted">Have a question? Drop us a message and we'll get back to you shortly.</p>
              <ContactForm />
            </div>
          </aside>
        </section>
      </div>

      <footer className="site-footer" role="contentinfo">© {new Date().getFullYear()} EZ Labs</footer>
    </div>
  )
}
