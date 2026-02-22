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
      <section className="bg-gradient-to-br from-purple to-navy text-ivory py-32 relative overflow-hidden">
        {/* Signature Element 1: Geometric Accent */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple/10 rounded-full -mr-48 -mb-48"></div>
        
        <Container>
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <Heading level={1} className="text-ivory mb-6">
              Design-driven websites that convert 3x better than commodities.
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              Custom sites built for speed, accessibility, conversion.
            </Paragraph>
            <Button variant="secondary">
              <Link href="#contact">Start Your Project</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="py-32 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-16">What We Build</Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'Custom Websites', desc: 'Branded sites built fast, optimized for conversion and speed.' },
              { name: 'E-Commerce', desc: 'Payment-ready platforms with inventory, shipping, analytics.' },
              { name: 'Web Applications', desc: 'Interactive tools with real-time data, user accounts, integrations.' },
              { name: 'Redesigns', desc: 'Modernize outdated sites with fresh design, performance gains.' },
            ].map((service) => (
              <Card key={service.name}>
                <Heading level={3} className="mb-3">{service.name}</Heading>
                <Paragraph>{service.desc}</Paragraph>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section id="process" className="py-32 bg-charcoal text-ivory">
        {/* Signature Element 2: Number Counter Animation */}
        <Container>
          <Heading level={2} className="text-center text-ivory mb-16">Our Process</Heading>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 'Discovery', desc: 'Understand goals, audience, competition.' },
              { step: 'Design', desc: 'Create wireframes, mockups, prototypes.' },
              { step: 'Build', desc: 'Code fast, optimize, test thoroughly.' },
              { step: 'Deploy', desc: 'Go live, monitor, provide support.' },
            ].map((item, idx) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-purple rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-2xl hover:scale-110 transition-transform">
                  {idx + 1}
                </div>
                <Heading level={4} className="text-ivory mb-2">{item.step}</Heading>
                <Paragraph size="sm" className="text-gray-400">{item.desc}</Paragraph>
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
