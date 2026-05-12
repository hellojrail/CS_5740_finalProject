import { useState } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

function Contact({ onSuccessfulSubmit }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!validateEmail(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: '',
    }));
    setSuccessMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSuccessMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        const backendErrors = {};

        if (Array.isArray(result.errors)) {
          result.errors.forEach((error) => {
            backendErrors[error.path] = error.msg;
          });
        }

        setErrors(backendErrors);
        setSuccessMessage('Please correct the form errors and try again.');
        return;
      }

      const visitorName = formData.name.trim();
      setSuccessMessage(`Thank you, ${visitorName}! Your message was sent to the Express backend successfully.`);
      onSuccessfulSubmit(visitorName);
      setFormData(initialForm);
    } catch (error) {
      setSuccessMessage('Unable to connect to the Express server. Start it with node server.js and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-grid">
      <article className="contact-card">
        <h2>Contact Me</h2>
        <p>
          This contact form connects to the Express backend. The server validates and sanitizes the name, email, and message fields.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <section>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
            <small className="error-message">{errors.name || ''}</small>
          </section>

          <section>
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            <small className="error-message">{errors.email || ''}</small>
          </section>

          <section>
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />
            <small className="error-message">{errors.phone || ''}</small>
          </section>

          <section>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Write your message here"
              value={formData.message}
              onChange={handleChange}
            />
            <small className="error-message">{errors.message || ''}</small>
          </section>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
          <p id="form-success">{successMessage}</p>
        </form>
      </article>

      <aside className="contact-card contact-details">
        <h3>Other Contact Information</h3>
        <ul className="contact-list">
          <li>
            Email: <a href="mailto:helloojrail@email.com">helloojrail@email.com</a>
          </li>
          <li>
            LinkedIn:{' '}
            <a href="https://www.linkedin.com/in/jereloverall/" target="_blank" rel="noreferrer">
              linkedin.com
            </a>
          </li>
        </ul>
        <section className="note">
          <p>Thank you for visiting my ePortfolio.</p>
        </section>
      </aside>
    </section>
  );
}

export default Contact;
