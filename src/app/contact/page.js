"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xykapjkk", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        setStatus("Thanks, your message has been sent.");
        form.reset();
      } else {
        const data = await response.json().catch(() => null);
        setStatus(data?.errors?.map((error) => error.message).join(", ") || "The message could not be sent. Please try again.");
      }
    } catch {
      setStatus("There was a network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="inner-page content-width contact-page">
        <header className="page-heading">
          <p className="eyebrow">CONTACT</p>
          <h1>Let&apos;s talk.</h1>
          <p>
            For Data Science opportunities, project discussions or a
            question about something I&apos;ve built, send me a message.
          </p>
        </header>

        <div className="contact-layout">
          <section className="contact-details">
            <h2>Reach me directly</h2>
            <div className="contact-detail">
              <span>Email</span>
              <a href="mailto:yashshelke9129@gmail.com">yashshelke9129@gmail.com</a>
            </div>
            <div className="contact-detail">
              <span>Phone</span>
              <a href="tel:+919136486029">+91 91364 86029</a>
            </div>
            <div className="contact-detail">
              <span>LinkedIn</span>
              <a href="https://www.linkedin.com/in/yashshelke8939/" target="_blank" rel="noreferrer">linkedin.com/in/yashshelke8939 ↗</a>
            </div>
            <div className="contact-detail">
              <span>GitHub</span>
              <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer">github.com/yashshelke9129-droid ↗</a>
            </div>
            <p className="contact-location">Based in Mumbai, Maharashtra, India.</p>
          </section>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input name="name" type="text" autoComplete="name" placeholder="Name" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </label>
            <label>
              Subject
              <input name="subject" type="text" placeholder="What would you like to discuss?" required />
            </label>
            <label>
              Message
              <textarea name="message" rows={6} placeholder="Write your message..." required />
            </label>
            <button type="submit" className="button button-dark" disabled={loading}>
              {loading ? "Sending..." : "Send message"}
            </button>
            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}