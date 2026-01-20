'use client'

import { Check, Terminal, Zap, Lock, Info } from 'lucide-react'
import { SpotlightButton } from '@/components/spotlight-button'
import { SpotlightCard } from '@/components/spotlight-card'
import { useToast } from '@/hooks/use-toast'
import Link from 'next/link'

export default function PricingPage() {
  const { toast } = useToast()

  const handlePaymentClick = () => {
    toast({
      title: 'Coming Soon',
      description: 'Payment integration is not yet available. This feature is currently under development.',
      duration: 5000,
    })
  }

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for trying out NeltCode',
      features: [
        '1 private repository',
        '500 MB encrypted storage',
        'Basic code editor',
        'End-to-end encryption',
        'Community support',
        'Basic syntax highlighting',
      ],
      cta: 'Get Started',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$12',
      period: 'per month',
      description: 'For individual developers',
      features: [
        'Unlimited private repositories',
        '50 GB encrypted storage',
        'Advanced code editor',
        'Priority support',
        'AI code suggestions (local)',
        'Advanced debugging tools',
        'Custom themes',
        'Version history (90 days)',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Plus',
      price: '$29',
      period: 'per month',
      description: 'For teams and organizations',
      features: [
        'Everything in Pro',
        '500 GB encrypted storage',
        'Team collaboration (up to 10 members)',
        'Advanced security features',
        'SSO integration',
        'Audit logs',
        'Version history (unlimited)',
        'Priority email & chat support',
        'Custom encryption keys',
      ],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'PAYG',
      price: 'Pay as you go',
      period: 'usage-based',
      description: 'Scale infinitely with your needs',
      features: [
        'Everything in Plus',
        'Unlimited storage',
        'Unlimited team members',
        '$0.10 per GB storage/month',
        '$5 per user/month',
        'Dedicated support',
        'Custom SLA',
        'On-premise deployment option',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 md:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Terminal className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">NeltCode</span>
            <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              In Development
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/#features" className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground md:inline-block">
              Features
            </Link>
            <Link href="/pricing" className="hidden text-sm text-primary md:inline-block">
              Pricing
            </Link>
            <Link href="/#docs" className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground md:inline-block">
              Docs
            </Link>
            <SpotlightButton size="sm" className="bg-primary text-primary-foreground transition-all hover:bg-primary/90">
              Get Started
            </SpotlightButton>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-12 md:px-6 md:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <Lock className="h-4 w-4" />
              <span>Simple, transparent pricing</span>
            </div>
            <span className="rounded-md border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Prices Subject to Change
            </span>
          </div>
          <h1 className="mb-6 text-balance text-5xl font-bold leading-tight tracking-tight md:text-6xl">
            Choose your <span className="text-primary">security plan</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-balance text-lg text-muted-foreground md:text-xl">
            All plans include end-to-end encryption and zero-knowledge architecture. Start free and scale as you grow.
          </p>
          <div className="flex items-center justify-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-muted-foreground">
            <Info className="h-4 w-4 text-primary" />
            <span>All features and pricing are placeholders and subject to change during development</span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="container mx-auto px-4 pb-20 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <SpotlightCard
              key={plan.name}
              className={`relative flex flex-col border-border bg-card p-6 ${
                plan.popular ? 'border-primary/50 bg-gradient-to-b from-primary/5 to-transparent' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="mb-2 text-2xl font-bold">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="mb-1 text-4xl font-bold">{plan.price}</div>
                <div className="text-sm text-muted-foreground">{plan.period}</div>
              </div>

              <ul className="mb-8 flex-1 space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <SpotlightButton
                onClick={handlePaymentClick}
                className={`w-full ${
                  plan.popular
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {plan.cta}
              </SpotlightButton>

              <p className="mt-3 text-center text-xs text-muted-foreground">
                Placeholder pricing only
              </p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* FAQ or Additional Info */}
      <section className="border-t border-border py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="mb-4 text-3xl font-bold">All plans include</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <SpotlightCard className="border-border bg-card p-6">
                <Lock className="mx-auto mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-bold">End-to-End Encryption</h3>
                <p className="text-sm text-muted-foreground">
                  Your code is encrypted before it leaves your device
                </p>
              </SpotlightCard>
              
              <SpotlightCard className="border-border bg-card p-6">
                <Zap className="mx-auto mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-bold">Zero-Knowledge</h3>
                <p className="text-sm text-muted-foreground">
                  We cannot access your code, even if we wanted to
                </p>
              </SpotlightCard>
              
              <SpotlightCard className="border-border bg-card p-6">
                <Terminal className="mx-auto mb-4 h-8 w-8 text-primary" />
                <h3 className="mb-2 font-bold">Open Source</h3>
                <p className="text-sm text-muted-foreground">
                  Audit our code and verify our security claims
                </p>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2026 NeltCode. Built with privacy in mind. Open source and auditable.</p>
            <p className="mt-2 text-xs text-primary">⚠️ This project is currently under development</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
