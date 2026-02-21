import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container } from '@/components/layout/Container';
import { Heading, Paragraph } from '@/components/content/Typography';
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata = {
  title: 'Contact - Borbi Enterprises',
  description: 'Get in touch with Borbi Enterprises',
};

export default function Contact() {
  const navLinks = [
    { label: 'Services', href: '/#services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <Navbar siteName="Borbi Enterprises" navLinks={navLinks} />

      {/* Contact Section */}
      <section className="py-20 bg-ivory">
        <Container>
          <div className="max-w-2xl mx-auto">
            <Heading level={1} className="text-center mb-4">
              [PLACEHOLDER: Get In Touch]
            </Heading>
            <Paragraph size="lg" className="text-center mb-12 text-gray-600">
              [PLACEHOLDER: We'd love to hear from you. Send us a message!]
            </Paragraph>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <Heading level={3} className="mb-6">Contact Information</Heading>
                <div className="space-y-6">
                  <div>
                    <Heading level={4} className="mb-2">Email</Heading>
                    <Paragraph>
                      <a href="mailto:info@borbienterprises.com" className="text-purple hover:text-navy">
                        info@borbienterprises.com
                      </a>
                    </Paragraph>
                  </div>
                  <div>
                    <Heading level={4} className="mb-2">Phone</Heading>
                    <Paragraph>[PLACEHOLDER: +1 (XXX) XXX-XXXX]</Paragraph>
                  </div>
                  <div>
                    <Heading level={4} className="mb-2">Address</Heading>
                    <Paragraph>[PLACEHOLDER: Physical Address]</Paragraph>
                  </div>
                  <div>
                    <Heading level={4} className="mb-2">Hours</Heading>
                    <Paragraph>[PLACEHOLDER: Monday - Friday, 9AM - 6PM EST]</Paragraph>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <ContactForm recipientEmail="info@borbienterprises.com" />
            </div>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <Footer
        companyName="Borbi Enterprises"
        contactEmail="info@borbienterprises.com"
      />
    </>
  );
}
