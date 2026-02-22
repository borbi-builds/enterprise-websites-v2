import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container, Card } from '@/components/layout/Container';
import { Heading, Paragraph } from '@/components/content/Typography';
import { Button } from '@/components/foundation/Button';
import Link from 'next/link';

export const metadata = {
  title: 'Equity Research Arm - Borbi Enterprises',
  description: '[PLACEHOLDER: Data-Driven Investment Analysis]',
};

export default function EquityResearch() {
  const navLinks = [
    { label: 'Reports', href: '#reports' },
    { label: 'Subscription', href: '#subscription' },
    { label: 'Contact', href: '#contact' },
    { label: '← Back', href: '/' },
  ];

  return (
    <>
      <Navbar siteName="Equity Research" navLinks={navLinks} ctaHref="#contact" />

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple to-navy text-ivory py-32 relative overflow-hidden">
        {/* Signature Element 1: Data Visualization Accent */}
        <div className="absolute top-20 right-20 opacity-10">
          <div className="flex gap-1">
            <div className="w-1 h-16 bg-ivory"></div>
            <div className="w-1 h-20 bg-ivory"></div>
            <div className="w-1 h-12 bg-ivory"></div>
            <div className="w-1 h-24 bg-ivory"></div>
          </div>
        </div>
        
        <Container>
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <Heading level={1} className="text-ivory mb-6">
              Exclusive data-driven analysis with pick accuracy others can't match.
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              Sector analysis, company profiles, valuation models, market trends.
            </Paragraph>
            <Button variant="secondary">
              <Link href="#contact">Subscribe Now</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Reports */}
      <section id="reports" className="py-32 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-16">Research Reports</Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'Sector Analysis', icon: '📊', desc: 'Deep dives into industry trends and dynamics.' },
              { name: 'Company Profiles', icon: '🏢', desc: 'Detailed financials, management, competitive position.' },
              { name: 'Valuation Models', icon: '💹', desc: 'DCF, comparables, peer analysis tools.' },
              { name: 'Market Trends', icon: '📈', desc: 'Macro insights, catalysts, risk factors.' },
            ].map((report) => (
              <Card key={report.name}>
                <div className="text-5xl mb-4">{report.icon}</div>
                <Heading level={3} className="mb-3">{report.name}</Heading>
                <Paragraph>{report.desc}</Paragraph>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Subscription */}
      <section id="subscription" className="py-32 bg-charcoal text-ivory relative">
        {/* Signature Element 2: Premium Accent Badge */}
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 opacity-10">
          <div className="px-8 py-2 border-2 border-purple rounded-full text-purple font-bold">PREMIUM</div>
        </div>
        
        <Container>
          <Heading level={2} className="text-center text-ivory mb-16">Subscription Plans</Heading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Basic', price: '$299', reports: '10 reports', highlight: false },
              { name: 'Professional', price: '$799', reports: 'Unlimited', highlight: true },
              { name: 'Enterprise', price: 'Custom', reports: 'Full access', highlight: false },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`p-8 rounded-lg border-2 transition-all hover:shadow-lg ${
                  plan.highlight ? 'border-purple bg-purple/10' : 'border-ivory'
                }`}
              >
                <Heading level={3} className="text-ivory mb-2">{plan.name}</Heading>
                <div className="text-3xl font-bold text-purple mb-1">{plan.price}</div>
                <Paragraph size="sm" className="text-gray-300 mb-6">/month</Paragraph>
                <Paragraph size="sm" className="text-gray-400 mb-6">{plan.reports}</Paragraph>
                <Button variant="secondary" className="w-full">
                  <Link href="#contact">Choose Plan</Link>
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Footer */}
      <Footer
        companyName="Equity Research Arm"
        contactEmail="hello@research.borbienterprises.com"
      />
    </>
  );
}
