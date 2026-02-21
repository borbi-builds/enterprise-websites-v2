import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container, Card } from '@/components/layout/Container';
import { Heading, Paragraph } from '@/components/content/Typography';
import { Button } from '@/components/foundation/Button';
import Link from 'next/link';

export const metadata = {
  title: 'Automation Arm - Borbi Enterprises',
  description: '[PLACEHOLDER: Workflow Automation for Business]',
};

export default function Automation() {
  const navLinks = [
    { label: 'Solutions', href: '#solutions' },
    { label: 'Benefits', href: '#benefits' },
    { label: 'Pricing', href: '#pricing' },
    { label: '← Back', href: '/' },
  ];

  return (
    <>
      <Navbar siteName="Automation Arm" navLinks={navLinks} ctaHref="#contact" />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple to-navy text-ivory py-20">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <Heading level={1} className="text-ivory mb-6">
              [PLACEHOLDER: Automate Your Workflows]
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              [PLACEHOLDER: Save time, reduce errors, scale your operations]
            </Paragraph>
            <Button variant="secondary">
              <Link href="#contact">Explore Solutions</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-20 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-12">Our Solutions</Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {['Process Automation', 'Data Integration', 'Workflow Optimization', 'Custom Automations'].map((solution) => (
              <Card key={solution}>
                <Heading level={3} className="mb-3">{solution}</Heading>
                <Paragraph>[PLACEHOLDER: {solution} description]</Paragraph>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 bg-charcoal text-ivory">
        <Container>
          <Heading level={2} className="text-center text-ivory mb-12">Why Choose Us</Heading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Efficiency', 'Reliability', 'Scalability'].map((benefit) => (
              <div key={benefit} className="text-center">
                <div className="text-4xl mb-4">✓</div>
                <Heading level={4} className="text-ivory mb-2">{benefit}</Heading>
                <Paragraph size="sm" className="text-gray-400">[PLACEHOLDER: {benefit} description]</Paragraph>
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
            <Heading level={3} className="mb-4">[PLACEHOLDER: Flexible Plans]</Heading>
            <Paragraph className="mb-6">Contact us for a free consultation and custom pricing.</Paragraph>
            <Button variant="primary">
              <Link href="#contact">Get Started</Link>
            </Button>
          </Card>
        </Container>
      </section>

      {/* Footer */}
      <Footer
        companyName="Automation Arm"
        contactEmail="hello@automation.borbienterprises.com"
      />
    </>
  );
}
