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
      <section className="bg-gradient-to-br from-purple to-navy text-ivory py-20">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <Heading level={1} className="text-ivory mb-6">
              [PLACEHOLDER: Data-Driven Investment Analysis]
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              [PLACEHOLDER: In-depth equity research reports for informed decisions]
            </Paragraph>
            <Button variant="secondary">
              <Link href="#contact">Subscribe Now</Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Reports */}
      <section id="reports" className="py-20 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-12">Research Reports</Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {['Sector Analysis', 'Company Profiles', 'Valuation Models', 'Market Trends'].map((report) => (
              <Card key={report}>
                <div className="text-4xl mb-4">📊</div>
                <Heading level={3} className="mb-3">{report}</Heading>
                <Paragraph>[PLACEHOLDER: {report} description]</Paragraph>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Subscription */}
      <section id="subscription" className="py-20 bg-charcoal text-ivory">
        <Container>
          <Heading level={2} className="text-center text-ivory mb-12">Subscription Plans</Heading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Basic', price: '[PLACEHOLDER: $X]', reports: 'Up to [PLACEHOLDER: 10]' },
              { name: 'Professional', price: '[PLACEHOLDER: $XX]', reports: 'Unlimited', highlight: true },
              { name: 'Enterprise', price: '[PLACEHOLDER: Custom]', reports: 'Custom Access' },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`p-6 rounded-lg border-2 ${
                  plan.highlight ? 'border-purple bg-purple/10' : 'border-ivory'
                }`}
              >
                <Heading level={3} className="text-ivory mb-2">{plan.name}</Heading>
                <div className="text-3xl font-bold text-purple mb-2">{plan.price}</div>
                <Paragraph size="sm" className="text-gray-300 mb-6">{plan.reports} reports/month</Paragraph>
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
