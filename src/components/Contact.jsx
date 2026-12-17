import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, Copy, Check, Clock, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon, FacebookIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

// ===================================================================
// Contact Section: Interactive Form, Quick Subject Presets & Copy Toast
// Easy to customize, clean React state management
// ===================================================================

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const presets = [
    "🚀 Project Collaboration",
    "💼 Full-time Role",
    "💡 Freelance Contract",
    "☕ Tech Discussion"
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectPreset = (preset) => {
    setFormData({ ...formData, subject: preset });
  };

  /*const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitError('');

    const emailSubject = formData.subject || `Portfolio Inquiry from ${formData.name}`;

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(personalInfo.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            _replyto: formData.email,
            _subject: emailSubject,
            message: formData.message
          })
        }
      );

      const data = await response.json();
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Failed to send message');
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 6000);
    } catch {
      const mailtoBody = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
      window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(mailtoBody)}`;
      setSubmitError(`Could not reach mail server directly. Opening your email app to send to ${personalInfo.email}.`);
    } finally {
      setIsSubmitting(false);
    }
  };
*/
const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitError('');

    const emailSubject = formData.subject || `Portfolio Inquiry from ${formData.name}`;

    try {
      // const response = await fetch('http://localhost:5000/api/send-email', {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     Accept: 'application/json'
      //   },
      //   body: JSON.stringify({
      //     name: formData.name,
      //     email: formData.email,
      //     subject: emailSubject,
      //     message: formData.message
      //   })
      // });
const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: '46197960-c6ba-401c-9b2c-92cf25937ba1',
          name: formData.name,
          email: formData.email,
          subject: emailSubject,
          message: formData.message
        })
      });




//       const response = await fetch('/api/send-email', {
//        method: 'POST',
//        headers: {
//        'Content-Type': 'application/json',
//        Accept: 'application/json'
//       },
//        body: JSON.stringify({
//     name: formData.name,
//     email: formData.email,
//     subject: emailSubject,
//     message: formData.message
//   })
// });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to send message');
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 6000);
    } catch (error) {
      setSubmitError('Could not send message. Please make sure the server is running or try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };










  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Get in Touch</span>
          <h2 className="section-title">Let's Build Something Great</h2>
          <p className="section-subtitle">
            Have a project in mind, an opportunity to discuss, or want to say hello? I'm always open to new connections.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Contact Cards & Socials */}
          <div className="contact-info-col">
            <SpotlightCard className="contact-info-card">
              <h3 className="contact-card-title">Contact Channels</h3>
              <p className="contact-card-desc">
                Feel free to email me directly or copy my email address with one click.
              </p>

              {/* Email Item */}
              <div className="contact-item">
                <div className="contact-icon-box">
                  <Mail size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-item-label">Direct Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="contact-item-link">
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="copy-btn"
                  title="Copy email to clipboard"
                  type="button"
                >
                  {copied ? <Check size={14} color="#4ade80" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              {/* Location Item */}
              <div className="contact-item">
                <div className="contact-icon-box">
                  <MapPin size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-item-label">Location</span>
                  <span className="contact-item-text">{personalInfo.location}</span>
                </div>
              </div>

              {/* Response Time Item */}
              <div className="contact-item">
                <div className="contact-icon-box">
                  <Clock size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-item-label">Typical Response Time</span>
                  <span className="contact-item-text">Within 12 - 24 hours</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="social-links-container">
                <span className="social-label">Find me online:</span>
                <div className="social-buttons">
                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon size={18} />
                  </a>
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedinIcon size={18} />
                  </a>
                  <a
                    href={personalInfo.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn"
                    aria-label="Facebook Profile"
                    title="Facebook"
                  >
                    <FacebookIcon size={18} />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="contact-form-col">
            <SpotlightCard className="contact-form-card">
              <h3 className="contact-card-title">Send a Direct Message</h3>

              {/* Quick Subject Presets */}
              <div className="preset-container">
                <span className="preset-label">Quick topics:</span>
                <div className="preset-tags">
                  {presets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`preset-tag ${formData.subject === preset ? 'active' : ''}`}
                      onClick={() => handleSelectPreset(preset)}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Your Name <span className="req">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Jane Doe"
                      required
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Your Email <span className="req">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. jane@company.com"
                      required
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry, Question, etc."
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Your Message <span className="req">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me a bit about what you have in mind..."
                    rows={4}
                    required
                    className="form-input form-textarea"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`btn btn-primary submit-btn ${isSubmitting ? 'loading' : ''}`}
                >
                  {isSubmitting ? (
                    <span>Sending message...</span>
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>

                {/* Success Banner */}
                {isSubmitted && (
                  <div className="submission-success-banner">
                    <CheckCircle2 size={20} color="#4ade80" />
                    <span>Thank you! Your message has been sent to {personalInfo.email}.</span>
                  </div>
                )}

                {submitError && (
                  <div className="submission-error-banner">
                    <span>{submitError}</span>
                  </div>
                )}
              </form>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );





}
