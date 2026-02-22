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
      name: 'Marketing',
      icon: '📊',
      description: '62 qualified leads monthly, vetted for intent.',
      href: '/marketing',
      stats: 'Pre-qualified. Vetted. Intent.',
    },
    {
      name: 'Website Services',
      icon: '💻',
      description: 'Design-first sites that convert 3x better.',
      href: '/website-services',
      stats: 'Design-driven. Conversion-proven. Premium.',
    },
    {
      name: 'Automation',
      icon: '⚙️',
      description: 'Automate workflows, save 20+ hours weekly.',
      href: '/automation',
      stats: 'Workflow. Intelligence. Scale.',
    },
    {
      name: 'Agent Sales',
      icon: '🤖',
      description: 'Pre-trained, audited, certified AI agents.',
      href: '/agent-sales',
      stats: 'Trained. Audited. Certified.',
    },
    {
      name: 'Equity Research',
      icon: '📈',
      description: 'Exclusive data with unmatched pick accuracy.',
      href: '/equity-research',
      stats: 'Exclusive. Data-driven. Accurate.',
    },
  ];

  return (
    <>
      <Navbar siteName="Borbi Enterprises" navLinks={navLinks} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy to-purple text-ivory py-32 relative overflow-hidden">
        {/* Signature Element 1: Geometric Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-ivory to-transparent opacity-20"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple/20 rounded-full blur-3xl"></div>
        
        <Container>
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <Heading level={1} className="text-ivory mb-6">
              Six integrated business arms, one unified platform.
            </Heading>
            <Paragraph size="lg" className="text-ivory mb-8">
              Marketing, websites, automation, AI agents, equity research. Built for scale.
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
      <section id="services" className="py-32 bg-ivory relative">
        {/* Signature Element 2: Accent Line Pattern */}
        <div className="absolute left-0 top-1/3 bottom-1/3 w-1 bg-gradient-to-b from-transparent via-purple to-transparent opacity-20"></div>
        <div className="absolute right-0 top-2/3 bottom-0 w-1 bg-gradient-to-b from-purple to-transparent opacity-20"></div>
        
        <Container>
          <Heading level={2} className="text-center mb-16">
            Six Integrated Business Arms
          </Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {arms.map((arm) => (
              <Card key={arm.name} className="hover:shadow-lg hover:scale-105 transition-all">
                <div className="text-5xl mb-4">{arm.icon}</div>
                <Heading level={3} className="mb-3">{arm.name}</Heading>
                <Paragraph className="mb-4 text-gray-600">{arm.description}</Paragraph>
                <p className="font-semibold text-purple mb-6 text-sm">{arm.stats}</p>
                <Button variant="primary">
                  <Link href={arm.href}>Explore →</Link>
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* How It Works */}
      <section id="about" className="py-32 bg-charcoal text-ivory">
        <Container>
          <Heading level={2} className="text-center text-ivory mb-16">
            How We Work
          </Heading>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: 1, title: 'Understand', desc: 'We learn your business, goals, competition.' },
              { num: 2, title: 'Strategy', desc: 'We build a tailored plan for your success.' },
              { num: 3, title: 'Execute', desc: 'We deliver results on time, every time.' },
              { num: 4, title: 'Scale', desc: 'We grow with you, adapt to your needs.' },
            ].map((step) => (
              <div key={step.num} className="text-center hover:scale-110 transition-transform">
                <div className="w-16 h-16 bg-purple rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl hover:bg-purple/80">
                  {step.num}
                </div>
                <Heading level={4} className="text-ivory mb-2">
                  {step.title}
                </Heading>
                <Paragraph size="sm" className="text-gray-400">
                  {step.desc}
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
