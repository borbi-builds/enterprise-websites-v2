import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container, Card } from '@/components/layout/Container';
import { Heading, Paragraph } from '@/components/content/Typography';
import { Button } from '@/components/foundation/Button';
import Link from 'next/link';

export const metadata = {
  title: 'Marketing Arm - Borbi Enterprises',
  description: '[PLACEHOLDER: 62 Qualified Leads in 30 Days]',
};

export default function Marketing() {
  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
    { label: '← Back', href: '/' },
  ];

  return (
    <>
      <Navbar siteName="Marketing Arm" navLinks={navLinks} ctaHref="#contact" />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple to-navy text-ivory py-20">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <Heading level={1} className="text-ivory mb-6">
              [PLACEHOLDER: 62 Qualified Leads in 30 Days]
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              [PLACEHOLDER: Campaign management, lead generation, copywriting, and analytics]
            </Paragraph>
            <Button variant="secondary">
              <Link href="#contact">Schedule Consultation</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-12">Services</Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {['Campaign Management', 'Lead Generation', 'Copywriting', 'Analytics'].map((service) => (
              <Card key={service}>
                <Heading level={3} className="mb-3">{service}</Heading>
                <Paragraph>[PLACEHOLDER: Service description for {service}]</Paragraph>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-charcoal text-ivory">
        <Container>
          <Heading level={2} className="text-center text-ivory mb-12">Pricing</Heading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Starter', price: '[PLACEHOLDER: $500]', period: '/month' },
              { name: 'Professional', price: '[PLACEHOLDER: $2000]', period: '/month', highlight: true },
              { name: 'Enterprise', price: '[PLACEHOLDER: $5000+]', period: '/month' },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`p-6 rounded-lg border-2 ${
                  tier.highlight ? 'border-purple bg-purple/10' : 'border-ivory'
                }`}
              >
                <Heading level={3} className="text-ivory mb-2">{tier.name}</Heading>
                <div className="text-3xl font-bold text-purple mb-2">{tier.price}</div>
                <Paragraph size="sm" className="text-gray-300 mb-6">{tier.period}</Paragraph>
                <Button variant="secondary" className="w-full">
                  <Link href="#contact">Learn More</Link>
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Footer */}
      <Footer
        companyName="Marketing Arm"
        contactEmail="hello@marketing.borbienterprises.com"
      />
    </>
  );
}
