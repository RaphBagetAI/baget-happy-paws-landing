import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Happy Paws Dog Walking</title>
        <meta name="description" content="Professional, caring, and local dog walking service. Trusted walkers, fair prices, and happy pups every walk." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main>
        <section className="hero">
          <img src="/logo.svg" className="logo" alt="Happy Paws logo" />
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0.4em 0 0.2em', color: '#0e265a' }}>Happy Paws Dog Walking</h1>
          <h2 style={{ fontWeight: 500, color: '#4174b8', fontSize: '1.28rem', margin: 0 }}>Professional, caring, and local dog walking service</h2>
          <button
            className="cta-btn"
            onClick={() => {
              document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Book a Free Meet & Greet
          </button>
        </section>

        <ul className="features-list">
          <li>30-minute walks: $25/walk (multi-dog: +$5 per dog)</li>
          <li>60-minute walks: $40/walk</li>
          <li>Bonded & insured, background-checked walkers</li>
          <li>Real-time text/photo updates on every walk</li>
          <li>Flexible scheduling—one-time or recurring</li>
          <li>Service area: [Your Local Area Here]</li>
        </ul>

        <section className="contact-section" id="contact">
          <h2>Contact & Booking</h2>
          <div className="contact-detail">
            Email: <a href="mailto:raphael@baget.ai">raphael@baget.ai</a>
          </div>
          <form action="mailto:raphael@baget.ai" method="POST" encType="text/plain" style={{ marginBottom: '1.6rem' }}>
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              required
              style={{ display: 'block', width: '100%', margin: '1rem 0', padding: '0.7em', borderRadius: 10, border: '1px solid #ccd8ed', fontSize: '1.07rem' }}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              style={{ display: 'block', width: '100%', margin: '1rem 0', padding: '0.7em', borderRadius: 10, border: '1px solid #ccd8ed', fontSize: '1.07rem' }}
            />
            <textarea
              name="message"
              placeholder="How can we help you? (Pet info, days/times needed, questions...)"
              rows={4}
              required
              style={{ width: '100%', margin: '1rem 0', padding: '0.7em', borderRadius: 10, border: '1px solid #ccd8ed', fontSize: '1.07rem', resize: 'vertical' }}
            ></textarea>
            <button type="submit" className="cta-btn" style={{ width: '100%', marginTop: 6 }}>
              Send Request
            </button>
          </form>
          <div style={{ fontSize: '0.98rem', color: '#7698c1', marginTop: '1rem' }}>
            We'll get back to you within 24 hours.
          </div>
        </section>

        <footer className="footer">
          © {new Date().getFullYear()} Happy Paws Dog Walking. All rights reserved.
        </footer>
      </main>
    </>
  );
}
