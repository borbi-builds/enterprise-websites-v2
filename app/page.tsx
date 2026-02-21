import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container, Card } from '@/components/layout/Container';
import { Heading, Paragraph } from '@/components/content/Typography';
import { Button } from '@/components/foundation/Button';
import Link from 'next/link';

export const metadata = {
  title: 'Borbi Enterprises - Multi-Arm Business Suite',
  description: '[PLACEHOLDER: Main hub description]',
};

export default function Home() {
  const navLinks = [
    { label: 'Services', href: '/#services' },
    { label: 'About', href: '/#about' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Contact', href: '/contact' },
  ];

  const arms = [
    {
      name: 'Marketing Arm',
      icon: '📊',
      description: '[PLACEHOLDER: Marketing arm description]',
      href: '/marketing',
      stats: '[PLACEHOLDER: 62 Qualified Leads]',
    },
    {
      name: 'Website Services Arm',
      icon: '💻',
      description: '[PLACEHOLDER: Website services description]',
      href: '/website-services',
      stats: '[PLACEHOLDER: Design-First]',
    },
    {
      name: 'Automation Arm',
      icon: '⚙️',
      description: '[PLACEHOLDER: Automation description]',
      href: '/automation',
      stats: '[PLACEHOLDER: Workflow Automation]',
    },
    {
      name: 'Agent Sales Arm',
      icon: '🤖',
      description: '[PLACEHOLDER: Agent sales description]',
      href: '/agent-sales',
      stats: '[PLACEHOLDER: Pre-Trained AI]',
    },
    {
      name: 'Equity Research Arm',
      icon: '📈',
      description: '[PLACEHOLDER: Equity research description]',
      href: '/equity-research',
      stats: '[PLACEHOLDER: Data-Driven Analysis]',
    },
  ];

  return (
    <>
      <Navbar siteName="Borbi Enterprises" navLinks={navLinks} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy to-purple text-ivory py-20">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <Heading level={1} className="text-ivory mb-6">
              [PLACEHOLDER: Hero Title]
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              [PLACEHOLDER: Hero Subtitle - Core value proposition]
            </Paragraph>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button variant="secondary">
                <Link href="#contact">Get Started</Link>
              </Button>
              <Button variant="ghost">
                <Link href="#services">Learn More</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Arms Section */}
      <section id="services" className="py-20 bg-ivory">
        <Container>
          <Heading level={2} className="text-center mb-12">
            Our Multi-Arm Business Suite
          </Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {arms.map((arm) => (
              <Card key={arm.name} className="hover:shadow-lg transition">
                <div className="text-4xl mb-4">{arm.icon}</div>
                <Heading level={3} className="mb-3">{arm.name}</Heading>
                <Paragraph className="mb-4 text-gray-600">{arm.description}</Paragraph>
                <p className="font-semibold text-purple mb-4">{arm.stats}</p>
                <Button variant="primary">
                  <Link href={arm.href}>Explore</Link>
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section id="about" className="py-20 bg-charcoal text-ivory">
        <Container>
          <Heading level={2} className="text-center text-ivory mb-12">
            [PLACEHOLDER: How It Works]
          </Heading>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 bg-purple rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  {step}
                </div>
                <Heading level={4} className="text-ivory mb-2">
                  [PLACEHOLDER: Step {step}]
                </Heading>
                <Paragraph size="sm" className="text-gray-400">
                  [PLACEHOLDER: Step description]
                </Paragraph>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Footer */}
      <Footer
        companyName="Borbi Enterprises"
        contactEmail="info@borbienterprises.com"
        footerLinks={[
          {
            section: 'Services',
            links: arms.map((arm) => ({ label: arm.name, href: arm.href })),
          },
          {
            section: 'Company',
            links: [
              { label: 'About', href: '/#about' },
              { label: 'Pricing', href: '/pricing' },
              { label: 'Contact', href: '/contact' },
            ],
          },
          {
            section: 'Legal',
            links: [
              { label: 'Privacy', href: '#' },
              { label: 'Terms', href: '#' },
            ],
          },
        ]}
      />
    </>
  );
}
