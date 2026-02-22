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
      <section className="bg-gradient-to-br from-purple to-navy text-ivory py-32 relative overflow-hidden">
        {/* Signature Element 1: Animated Accent Line */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ivory to-transparent opacity-20"></div>
        
        <Container>
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <Heading level={1} className="text-ivory mb-6">
              Automate workflows to save 20+ hours weekly per employee.
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              Process automation, data integration, workflow optimization, custom solutions.
            </Paragraph>
            <Button variant="secondary">
              <Link href="#contact">Explore Solutions</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Solutions */}
      <section id="solutions" className="py-32 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-16">Our Solutions</Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'Process Automation', desc: 'Eliminate manual tasks, reduce errors, increase speed.' },
              { name: 'Data Integration', desc: 'Connect systems, sync data, eliminate duplicates.' },
              { name: 'Workflow Optimization', desc: 'Streamline operations, improve efficiency, save hours.' },
              { name: 'Custom Automations', desc: 'Built for your unique business needs and goals.' },
            ].map((solution) => (
              <Card key={solution.name}>
                <Heading level={3} className="mb-3">{solution.name}</Heading>
                <Paragraph>{solution.desc}</Paragraph>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-32 bg-charcoal text-ivory relative">
        {/* Signature Element 2: Credential Badge Animation */}
        <div className="absolute top-0 right-0 opacity-5 text-6xl">⚙️</div>
        
        <Container>
          <Heading level={2} className="text-center text-ivory mb-16">Why Choose Us</Heading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { benefit: 'Efficiency', desc: '50-70% time savings on automated tasks.' },
              { benefit: 'Reliability', desc: '99.9% uptime, zero human error.' },
              { benefit: 'Scalability', desc: 'Grows with your business needs.' },
            ].map((item) => (
              <div key={item.benefit} className="text-center hover:scale-105 transition-transform">
                <div className="text-5xl mb-4">✓</div>
                <Heading level={4} className="text-ivory mb-2">{item.benefit}</Heading>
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
