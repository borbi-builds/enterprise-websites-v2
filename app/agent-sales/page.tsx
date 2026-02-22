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
      <section className="bg-gradient-to-br from-purple to-navy text-ivory py-32 relative overflow-hidden">
        {/* Signature Element 1: Geometric Lines */}
        <div className="absolute -top-32 -right-32 w-64 h-64 border border-ivory/10 rounded-full"></div>
        <div className="absolute -bottom-16 -left-16 w-48 h-48 border border-purple/20 rounded-full"></div>
        
        <Container>
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <Heading level={1} className="text-ivory mb-6">
              Pre-trained, audited, certified AI agents that sell 24/7.
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              Sales, support, lead qualification. Built, deployed, audited.
            </Paragraph>
            <Button variant="secondary">
              <Link href="#contact">Deploy an Agent</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Agents */}
      <section id="agents" className="py-32 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-16">Available Agents</Heading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sales Agent', icon: '💼', desc: 'Qualifies leads, books meetings, closes deals.' },
              { name: 'Support Agent', icon: '🎧', desc: 'Answers FAQs, resolves issues, escalates properly.' },
              { name: 'Lead Agent', icon: '🎯', desc: 'Engages prospects, captures info, nurtures.' },
            ].map((item) => (
              <Card key={item.name}>
                <div className="text-5xl mb-4">{item.icon}</div>
                <Heading level={3} className="mb-3">{item.name}</Heading>
                <Paragraph>{item.desc}</Paragraph>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="py-32 bg-charcoal text-ivory relative">
        {/* Signature Element 2: Premium Accent */}
        <div className="absolute top-8 left-8 w-2 h-2 bg-purple rounded-full"></div>
        <div className="absolute bottom-8 right-8 w-3 h-3 bg-purple rounded-full"></div>
        
        <Container>
          <Heading level={2} className="text-center text-ivory mb-16">Key Features</Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { feature: '24/7 Availability', desc: 'Always on, no breaks, no holidays.' },
              { feature: 'Natural Conversations', desc: 'Talks like humans, builds rapport instantly.' },
              { feature: 'Lead Qualification', desc: 'Asks right questions, disqualifies fast.' },
              { feature: 'Integration Ready', desc: 'Connects to CRM, email, calendars.' },
            ].map((item) => (
              <div key={item.feature} className="flex gap-4">
                <div className="text-2xl flex-shrink-0">✓</div>
                <div>
                  <Heading level={4} className="text-ivory mb-2">{item.feature}</Heading>
                  <Paragraph size="sm" className="text-gray-400">{item.desc}</Paragraph>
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
