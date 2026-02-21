import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container, Card } from '@/components/layout/Container';
import { Heading, Paragraph } from '@/components/content/Typography';
import { Button } from '@/components/foundation/Button';
import Link from 'next/link';

export const metadata = {
  title: 'Agent Sales Arm - Borbi Enterprises',
  description: '[PLACEHOLDER: Pre-Trained AI Sales Agents]',
};

export default function AgentSales() {
  const navLinks = [
    { label: 'Agents', href: '#agents' },
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: '← Back', href: '/' },
  ];

  return (
    <>
      <Navbar siteName="Agent Sales Arm" navLinks={navLinks} ctaHref="#contact" />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple to-navy text-ivory py-20">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <Heading level={1} className="text-ivory mb-6">
              [PLACEHOLDER: Pre-Trained AI Sales Agents]
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              [PLACEHOLDER: Intelligent agents that close deals 24/7]
            </Paragraph>
            <Button variant="secondary">
              <Link href="#contact">Deploy an Agent</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Agents */}
      <section id="agents" className="py-20 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-12">Available Agents</Heading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Sales Agent', 'Support Agent', 'Lead Agent'].map((agent) => (
              <Card key={agent}>
                <div className="text-4xl mb-4">🤖</div>
                <Heading level={3} className="mb-3">{agent}</Heading>
                <Paragraph>[PLACEHOLDER: {agent} capabilities]</Paragraph>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-charcoal text-ivory">
        <Container>
          <Heading level={2} className="text-center text-ivory mb-12">Key Features</Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {['24/7 Availability', 'Natural Conversations', 'Lead Qualification', 'Integration Ready'].map((feature) => (
              <div key={feature} className="flex gap-4">
                <div className="text-2xl">✓</div>
                <div>
                  <Heading level={4} className="text-ivory mb-2">{feature}</Heading>
                  <Paragraph size="sm" className="text-gray-400">[PLACEHOLDER: {feature} description]</Paragraph>
                </div>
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
            <Heading level={3} className="mb-4">[PLACEHOLDER: Agent Pricing]</Heading>
            <Paragraph className="mb-6">Pay per conversation or monthly subscription options available.</Paragraph>
            <Button variant="primary">
              <Link href="#contact">View Plans</Link>
            </Button>
          </Card>
        </Container>
      </section>

      {/* Footer */}
      <Footer
        companyName="Agent Sales Arm"
        contactEmail="hello@agents.borbienterprises.com"
      />
    </>
  );
}
