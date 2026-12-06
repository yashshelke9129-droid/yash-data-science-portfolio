"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactSection() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setLoading(true);
    setStatus("");

    try {
      const formData = new FormData(form);
      const response = await fetch("https://formspree.io/f/xykapjkk", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        setStatus("Thanks for reaching out. Your message has been sent.");
        form.reset();
      } else {
        const data = await response.json().catch(() => null);
        setStatus(data?.errors?.map((error) => error.message).join(", ") || "Unable to send your message. Please try again.");
      }
    } catch {
      setStatus("A network error occurred. Please try again or email me directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="inner-page page-container contact-page">
        <header className="inner-hero">
          <p className="section-kicker">CONTACT / SAY HELLO</p>
          <h1>Have something<br /><em>in mind?</em></h1>
          <p className="inner-lede">For Data Science opportunities, project discussions or collaboration, send a note. I&apos;ll get back to you as soon as I can.</p>
        </header>

        <div className="contact-layout">
          <aside className="contact-details">
            <div className="contact-detail">
              <span className="meta-label">EMAIL</span>
              <a href="mailto:yashshelke9129@gmail.com">yashshelke9129@gmail.com ↗</a>
            </div>
            <div className="contact-detail">
              <span className="meta-label">LINKEDIN</span>
              <a href="https://www.linkedin.com/in/yashshelke8939/" target="_blank" rel="noreferrer">linkedin.com/in/yashshelke8939 ↗</a>
            </div>
            <div className="contact-detail">
              <span className="meta-label">GITHUB</span>
              <a href="https://github.com/yashshelke9129-droid" target="_blank" rel="noreferrer">github.com/yashshelke9129-droid ↗</a>
            </div>
            <div className="contact-detail">
              <span className="meta-label">LOCATION</span>
              <p>Mumbai, Maharashtra, India</p>
            </div>
          </aside>

          <section className="contact-form-card">
            <div className="contact-form-heading">
              <p className="section-kicker">SEND A MESSAGE</p>
              <h2>Let&apos;s start a conversation.</h2>
            </div>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-two-columns">
                <div className="form-field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" type="text" placeholder="Name" autoComplete="name" required />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" placeholder="name@example.com" autoComplete="email" required />
                </div>
              </div>
              <div className="form-field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" placeholder="What would you like to discuss?" required />
              </div>
              <div className="form-field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={6} placeholder="Write your message..." required />
              </div>
              <button type="submit" className="button button-primary form-submit" disabled={loading}>
                {loading ? "Sending..." : "Send message"} <span>↗</span>
              </button>
              {status && <p role="status" className={"form-status" + (status.startsWith("Thanks") ? " success" : " error")}>{status}</p>}
            </form>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
