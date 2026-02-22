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
      <section className="bg-gradient-to-br from-purple to-navy text-ivory py-32 relative overflow-hidden">
        {/* Signature Element 1: Geometric Accent Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-ivory to-transparent opacity-30"></div>
        
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <Heading level={1} className="text-ivory mb-6">
              62 qualified leads monthly — vetted for buying intent, specific to your industry.
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              Campaign management, lead gen, copywriting, analytics.
            </Paragraph>
            <Button variant="secondary">
              <Link href="#contact">Schedule Consultation</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="py-32 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-16">Services</Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'Campaign Management', desc: 'Strategic planning, execution, and optimization across all channels.' },
              { name: 'Lead Generation', desc: 'Targeted prospecting to attract high-intent buyers in your space.' },
              { name: 'Copywriting', desc: 'Conversion-focused messaging that resonates with ideal customers.' },
              { name: 'Analytics', desc: 'Real-time reporting on leads, response rates, and ROI metrics.' },
            ].map((service) => (
              <Card key={service.name}>
                <Heading level={3} className="mb-3">{service.name}</Heading>
                <Paragraph>{service.desc}</Paragraph>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-32 bg-charcoal text-ivory">
        {/* Signature Element 2: Credential Badge */}
        <div className="absolute top-32 right-8 opacity-10">
          <div className="w-32 h-32 rounded-full border-2 border-purple flex items-center justify-center">
            <span className="text-purple font-bold text-lg">⭐ A++</span>
          </div>
        </div>
        
        <Container>
          <Heading level={2} className="text-center text-ivory mb-16">Pricing</Heading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Starter', price: '$500', period: '/month', features: '5 campaigns' },
              { name: 'Professional', price: '$2000', period: '/month', highlight: true, features: '20 campaigns' },
              { name: 'Enterprise', price: 'Custom', period: '/month', features: 'Unlimited' },
            ].map((tier) => (
              <div
                key={tier.name}
                className={`p-8 rounded-lg border-2 transition-all hover:shadow-lg ${
                  tier.highlight ? 'border-purple bg-purple/10' : 'border-ivory'
                }`}
              >
                <Heading level={3} className="text-ivory mb-2">{tier.name}</Heading>
                <div className="text-3xl font-bold text-purple mb-1">{tier.price}</div>
                <Paragraph size="sm" className="text-gray-300 mb-6">{tier.period}</Paragraph>
                <Paragraph size="sm" className="text-gray-400 mb-6">{tier.features}</Paragraph>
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
