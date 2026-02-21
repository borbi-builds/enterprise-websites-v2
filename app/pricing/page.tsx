import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { Container, Card } from '@/components/layout/Container';
import { Heading, Paragraph } from '@/components/content/Typography';
import { Button } from '@/components/foundation/Button';
import Link from 'next/link';

export const metadata = {
  title: 'Pricing - Borbi Enterprises',
  description: '[PLACEHOLDER: Pricing page description]',
};

export default function Pricing() {
  const navLinks = [
    { label: 'Services', href: '/#services' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Contact', href: '/contact' },
  ];

  const pricingTiers = [
    {
      name: 'Starter',
      price: '[PLACEHOLDER: $X]',
      description: '[PLACEHOLDER: For small teams]',
      features: ['[PLACEHOLDER: Feature 1]', '[PLACEHOLDER: Feature 2]', '[PLACEHOLDER: Feature 3]'],
    },
    {
      name: 'Professional',
      price: '[PLACEHOLDER: $XX]',
      description: '[PLACEHOLDER: For growing businesses]',
      features: ['[PLACEHOLDER: Feature 1]', '[PLACEHOLDER: Feature 2]', '[PLACEHOLDER: Feature 3]', '[PLACEHOLDER: Feature 4]'],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: '[PLACEHOLDER: Custom]',
      description: '[PLACEHOLDER: For large organizations]',
      features: ['[PLACEHOLDER: All features]', '[PLACEHOLDER: Priority support]', '[PLACEHOLDER: Custom solutions]'],
    },
  ];

  return (
    <>
      <Navbar siteName="Borbi Enterprises" navLinks={navLinks} />

      {/* Pricing Section */}
      <section className="py-20 bg-ivory">
        <Container>
          <div className="text-center mb-12">
            <Heading level={1} className="mb-4">[PLACEHOLDER: Pricing]</Heading>
            <Paragraph size="lg">[PLACEHOLDER: Choose the perfect plan for your needs]</Paragraph>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative ${
                  tier.highlighted ? 'ring-2 ring-purple transform scale-105' : ''
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-purple text-ivory px-3 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <Heading level={3} className="mb-2">{tier.name}</Heading>
                <div className="text-3xl font-bold text-purple mb-2">{tier.price}</div>
                <Paragraph size="sm" className="text-gray-600 mb-6">
                  {tier.description}
                </Paragraph>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-purple font-bold">✓</span>
                      <Paragraph size="sm">{feature}</Paragraph>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={tier.highlighted ? 'primary' : 'secondary'}
                  className="w-full"
                >
                  <Link href="/contact">Get Started</Link>
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Footer */}
      <Footer
        companyName="Borbi Enterprises"
        contactEmail="pricing@borbienterprises.com"
      />
    </>
  );
}
