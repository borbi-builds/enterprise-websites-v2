'use client';

import React, { useState } from 'react';
import { Input } from '@/components/foundation/Input';
import { Button } from '@/components/foundation/Button';

interface ContactFormProps {
  recipientEmail: string;
  onSubmit?: (data: any) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  recipientEmail,
  onSubmit,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      const mailto = `mailto:${recipientEmail}?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;
      window.location.href = mailto;
      setSubmitted(true);
      setLoading(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-lg">
      <Input
        type="text"
        name="name"
        label="Full Name"
        placeholder="Your name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <Input
        type="email"
        name="email"
        label="Email Address"
        placeholder="your@email.com"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <Input
        type="text"
        name="subject"
        label="Subject"
        placeholder="What is this about?"
        value={formData.subject}
        onChange={handleChange}
        required
      />

      <div>
        <label className="block text-sm font-semibold text-charcoal mb-2">
          Message
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us more..."
          className="w-full px-4 py-2.5 border-2 border-charcoal rounded font-body focus:outline-2 focus:outline-offset-0 focus:outline-purple"
          rows={6}
          required
        />
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={loading}>
        {loading ? 'Sending...' : 'Send Message'}
      </Button>

      {submitted && (
        <p className="text-green-600 text-sm font-semibold">
          ✓ Message sent! Check your email to complete the submission.
        </p>
      )}
    </form>
  );
};
