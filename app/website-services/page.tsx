import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container, Card } from '@/components/layout/Container';
import { Heading, Paragraph } from '@/components/content/Typography';
import { Button } from '@/components/foundation/Button';
import Link from 'next/link';

export const metadata = {
  title: 'Website Services Arm - Borbi Enterprises',
  description: '[PLACEHOLDER: Design-First Web Development]',
};

export default function WebsiteServices() {
  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: '← Back', href: '/' },
  ];

  return (
    <>
      <Navbar siteName="Website Services" navLinks={navLinks} ctaHref="#contact" />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple to-navy text-ivory py-20">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <Heading level={1} className="text-ivory mb-6">
              [PLACEHOLDER: Design-First Web Development]
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              [PLACEHOLDER: Beautiful, fast, and accessible websites that convert]
            </Paragraph>
            <Button variant="secondary">
              <Link href="#contact">Start Your Project</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-12">What We Build</Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {['Custom Websites', 'E-Commerce Platforms', 'Web Applications', 'Redesigns'].map((service) => (
              <Card key={service}>
                <Heading level={3} className="mb-3">{service}</Heading>
                <Paragraph>[PLACEHOLDER: {service} description]</Paragraph>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section id="process" className="py-20 bg-charcoal text-ivory">
        <Container>
          <Heading level={2} className="text-center text-ivory mb-12">Our Process</Heading>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {['Discovery', 'Design', 'Build', 'Deploy'].map((step, idx) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 bg-purple rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  {idx + 1}
                </div>
                <Heading level={4} className="text-ivory mb-2">{step}</Heading>
                <Paragraph size="sm" className="text-gray-400">[PLACEHOLDER: {step} description]</Paragraph>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-12">Pricing</Heading>
          <Card className="max-w-2xl mx-auto text-center">
            <Heading level={3} className="mb-4">[PLACEHOLDER: Custom Quote]</Heading>
            <Paragraph className="mb-6">
              Every project is unique. Let's discuss your needs and create a tailored quote.
            </Paragraph>
            <Button variant="primary">
              <Link href="#contact">Get a Quote</Link>
            </Button>
          </Card>
        </Container>
      </section>

      {/* Footer */}
      <Footer
        companyName="Website Services"
        contactEmail="hello@websites.borbienterprises.com"
      />
    </>
  );
}
