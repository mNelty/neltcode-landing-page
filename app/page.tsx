import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Shield, Lock, Eye, Code2, Terminal, Server, GitBranch, Zap } from 'lucide-react'
import { SpotlightButton } from '@/components/spotlight-button'
import { SpotlightCard } from '@/components/spotlight-card'
import Link from 'next/link'

export default function NeltCodeLanding() {
  return (
    <div className="min-h-screen bg-background text-foreground">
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
            <a href="#features" className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground md:inline-block">
              Features
            </a>
            <Link href="/pricing" className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground md:inline-block">
              Pricing
            </Link>
            <a href="#docs" className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground md:inline-block">
              Docs
            </a>
            <SpotlightButton size="sm" className="bg-primary text-primary-foreground transition-all hover:bg-primary/90">
              Get Started
            </SpotlightButton>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-20 md:px-6 md:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <Shield className="h-4 w-4" />
              <span>{'Zero-knowledge architecture'}</span>
            </div>
            <span className="rounded-md border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Under Development
            </span>
          </div>
          <h1 className="mb-6 text-balance text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Code with <span className="text-primary">absolute privacy</span>
          </h1>
          <p className="mb-8 text-pretty text-lg text-muted-foreground md:text-xl">
            {'NeltCode is a security-first code editor with end-to-end encryption, zero-knowledge storage, and privacy-preserving architecture. Your code never leaves your control.'}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <SpotlightButton size="lg" className="bg-primary text-primary-foreground transition-all hover:bg-primary/90">
              <Terminal className="mr-2 h-5 w-5" />
              Start Coding Securely
            </SpotlightButton>
            <SpotlightButton asChild size="lg" variant="outline" className="border-border bg-transparent text-foreground transition-all hover:bg-secondary">
              <a href="https://github.com/mNelty/neltcode-tui" target="_blank" rel="noopener noreferrer">
                <GitBranch className="mr-2 h-5 w-5" />
                View on GitHub
              </a>
            </SpotlightButton>
          </div>
        </div>

        {/* Terminal Preview */}
        <div className="mx-auto mt-16 max-w-5xl">
          <SpotlightCard className="overflow-hidden border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-destructive" />
                <div className="h-3 w-3 rounded-full bg-[#fbbf24]" />
                <div className="h-3 w-3 rounded-full bg-[#10b981]" />
              </div>
              <span className="text-xs text-muted-foreground">{'editor.ts — NeltCode'}</span>
            </div>
            <div className="bg-[#0a0a0a] p-6 font-mono text-sm">
              <div className="space-y-2">
                <div className="text-muted-foreground">
                  <span className="text-[#8b5cf6]">{'import'}</span> {'{'}
                  <span className="text-[#22d3ee]"> encrypt</span>,
                  <span className="text-[#22d3ee]"> decrypt </span>
                  {'}'} <span className="text-[#8b5cf6]">{'from'}</span> <span className="text-[#10b981]">{'\'@neltcode/crypto\''}</span>;
                </div>
                <div className="text-muted-foreground">
                  <span className="text-[#8b5cf6]">{'import'}</span> {'{'}
                  <span className="text-[#22d3ee]"> SecureStorage </span>
                  {'}'} <span className="text-[#8b5cf6]">{'from'}</span> <span className="text-[#10b981]">{'\'@neltcode/storage\''}</span>;
                </div>
                <div className="h-4" />
                <div>
                  <span className="text-[#8b5cf6]">{'const'}</span> <span className="text-[#22d3ee]">{'storage'}</span> = <span className="text-[#8b5cf6]">{'new'}</span> <span className="text-[#fbbf24]">{'SecureStorage'}</span>();
                </div>
                <div className="h-4" />
                <div className="text-muted-foreground">
                  <span className="text-[#6b7280]">{'// Your code is encrypted before it ever leaves your device'}</span>
                </div>
                <div>
                  <span className="text-[#8b5cf6]">{'const'}</span> <span className="text-[#22d3ee]">{'encryptedCode'}</span> = <span className="text-[#8b5cf6]">{'await'}</span> <span className="text-[#fbbf24]">{'encrypt'}</span>(sourceCode);
                </div>
                <div>
                  <span className="text-[#8b5cf6]">{'await'}</span> storage.<span className="text-[#fbbf24]">{'save'}</span>(encryptedCode);
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Privacy First Section */}
      <section className="border-t border-border bg-secondary/50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{'Privacy isn\'t optional'}</h2>
            <p className="text-balance text-lg text-muted-foreground">
              {'In a world where data breaches are commonplace, NeltCode takes a different approach. We can\'t access your code because we designed it that way.'}
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
            <SpotlightCard className="border-border bg-card p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold">{'Zero-Knowledge'}</h3>
              <p className="text-muted-foreground">
                {'We can\'t read your code. Period. All encryption happens client-side with keys only you control.'}
              </p>
            </SpotlightCard>

            <SpotlightCard className="border-border bg-card p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold">{'End-to-End Encrypted'}</h3>
              <p className="text-muted-foreground">
                {'Your code is encrypted before transmission and remains encrypted at rest. No plaintext ever touches our servers.'}
              </p>
            </SpotlightCard>

            <SpotlightCard className="border-border bg-card p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Eye className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold">{'Open Source'}</h3>
              <p className="text-muted-foreground">
                {'Don\'t trust, verify. Our entire codebase is open source so you can audit our security claims yourself.'}
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{'Built for developers who value security'}</h2>
            <p className="text-balance text-lg text-muted-foreground">
              {'All the features you need, with security baked in from the ground up.'}
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            <div className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                <Code2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">{'IntelliSense & Auto-completion'}</h3>
                <p className="text-muted-foreground">
                  {'Smart code completion powered by local models. No code sent to external servers.'}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                <GitBranch className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">{'Git Integration'}</h3>
                <p className="text-muted-foreground">
                  {'Seamless version control with encrypted repository storage and secure commit signing.'}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                <Terminal className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">{'Integrated Terminal'}</h3>
                <p className="text-muted-foreground">
                  {'Execute commands securely with sandboxed terminal access and encrypted shell history.'}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">{'Lightning Fast'}</h3>
                <p className="text-muted-foreground">
                  {'Native performance with instant file loading. Security doesn\'t mean slow.'}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                <Server className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">{'Self-Hostable'}</h3>
                <p className="text-muted-foreground">
                  {'Run NeltCode on your own infrastructure. Full control, zero compromises.'}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-xl font-bold">{'Multi-Factor Auth'}</h3>
                <p className="text-muted-foreground">
                  {'Hardware key support, biometrics, and TOTP. Your account stays secure.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="border-t border-border bg-secondary/50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{'Zero-knowledge architecture'}</h2>
            <p className="text-balance text-lg text-muted-foreground">
              {'Understanding how NeltCode protects your code at every layer.'}
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-4xl">
            <SpotlightCard className="border-border bg-card p-8">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    1
                  </div>
                  <div>
                    <h3 className="mb-2 text-lg font-bold">{'Client-Side Encryption'}</h3>
                    <p className="text-muted-foreground">
                      {'All code is encrypted on your device before transmission using AES-256-GCM. Your encryption keys never leave your browser.'}
                    </p>
                  </div>
                </div>

                <div className="ml-4 border-l-2 border-border pl-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      2
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-bold">{'Encrypted Transit'}</h3>
                      <p className="text-muted-foreground">
                        {'Data travels over TLS 1.3 with certificate pinning. Double encryption ensures security even if transport layer is compromised.'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="ml-8 border-l-2 border-border pl-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      3
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-bold">{'Encrypted at Rest'}</h3>
                      <p className="text-muted-foreground">
                        {'Servers store only encrypted blobs. No plaintext code ever exists on our infrastructure. We physically cannot access your work.'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="ml-4 border-l-2 border-border pl-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      4
                    </div>
                    <div>
                      <h3 className="mb-2 text-lg font-bold">{'Secure Decryption'}</h3>
                      <p className="text-muted-foreground">
                        {'Encrypted data is retrieved and decrypted locally on your device. Only you have the keys to unlock your code.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Code Sample Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{'Simple, secure API'}</h2>
            <p className="text-balance text-lg text-muted-foreground">
              {'Integrate NeltCode into your workflow with just a few lines of code.'}
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-4xl">
            <SpotlightCard className="overflow-hidden border-border bg-card">
              <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-destructive" />
                  <div className="h-3 w-3 rounded-full bg-[#fbbf24]" />
                  <div className="h-3 w-3 rounded-full bg-[#10b981]" />
                </div>
                <span className="text-xs text-muted-foreground">{'quickstart.ts'}</span>
              </div>
              <div className="bg-[#0a0a0a] p-6 font-mono text-sm">
                <div className="space-y-2">
                  <div className="text-muted-foreground">
                    <span className="text-[#8b5cf6]">{'import'}</span> {'{'}
                    <span className="text-[#22d3ee]"> NeltCode </span>
                    {'}'} <span className="text-[#8b5cf6]">{'from'}</span> <span className="text-[#10b981]">{'\'neltcode\''}</span>;
                  </div>
                  <div className="h-4" />
                  <div className="text-muted-foreground">
                    <span className="text-[#6b7280]">{'// Initialize with your encryption keys'}</span>
                  </div>
                  <div>
                    <span className="text-[#8b5cf6]">{'const'}</span> <span className="text-[#22d3ee]">{'editor'}</span> = <span className="text-[#8b5cf6]">{'new'}</span> <span className="text-[#fbbf24]">{'NeltCode'}</span>({'{'})
                  </div>
                  <div className="ml-4">
                    <span className="text-[#22d3ee]">{'encryptionKey'}</span>: <span className="text-[#10b981]">{'process.env.ENCRYPTION_KEY'}</span>,
                  </div>
                  <div className="ml-4">
                    <span className="text-[#22d3ee]">{'storageBackend'}</span>: <span className="text-[#10b981]">{'\'local\''}</span>,
                  </div>
                  <div>{'});'}</div>
                  <div className="h-4" />
                  <div className="text-muted-foreground">
                    <span className="text-[#6b7280]">{'// Save your work securely'}</span>
                  </div>
                  <div>
                    <span className="text-[#8b5cf6]">{'await'}</span> editor.<span className="text-[#fbbf24]">{'saveFile'}</span>(<span className="text-[#10b981]">{'\'main.ts\''}</span>, sourceCode);
                  </div>
                  <div className="h-4" />
                  <div className="text-muted-foreground">
                    <span className="text-[#6b7280]">{'// Retrieve and decrypt automatically'}</span>
                  </div>
                  <div>
                    <span className="text-[#8b5cf6]">{'const'}</span> <span className="text-[#22d3ee]">{'code'}</span> = <span className="text-[#8b5cf6]">{'await'}</span> editor.<span className="text-[#fbbf24]">{'loadFile'}</span>(<span className="text-[#10b981]">{'\'main.ts\''}</span>);
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Future Vision Section */}
      <section className="border-t border-border bg-secondary/50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{'The future of secure development'}</h2>
            <p className="text-balance text-lg text-muted-foreground">
              {'We\'re just getting started. Here\'s what\'s coming next.'}
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
            <SpotlightCard className="border-border bg-card p-6">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {'Coming Soon'}
              </div>
              <h3 className="mb-2 text-xl font-bold">{'Collaborative Editing'}</h3>
              <p className="text-muted-foreground">
                {'Real-time collaboration with end-to-end encryption. Share without compromising security.'}
              </p>
            </SpotlightCard>

            <SpotlightCard className="border-border bg-card p-6">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {'In Development'}
              </div>
              <h3 className="mb-2 text-xl font-bold">{'AI Code Assistant'}</h3>
              <p className="text-muted-foreground">
                {'Local AI models for code suggestions. Intelligence without privacy trade-offs.'}
              </p>
            </SpotlightCard>

            <SpotlightCard className="border-border bg-card p-6">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {'Roadmap'}
              </div>
              <h3 className="mb-2 text-xl font-bold">{'Mobile Apps'}</h3>
              <p className="text-muted-foreground">
                {'Code securely on the go with native iOS and Android apps.'}
              </p>
            </SpotlightCard>

            <SpotlightCard className="border-border bg-card p-6">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {'Roadmap'}
              </div>
              <h3 className="mb-2 text-xl font-bold">{'Browser Extensions'}</h3>
              <p className="text-muted-foreground">
                {'Integrate NeltCode security into your existing development tools.'}
              </p>
            </SpotlightCard>

            <SpotlightCard className="border-border bg-card p-6">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {'Research'}
              </div>
              <h3 className="mb-2 text-xl font-bold">{'Quantum-Safe Crypto'}</h3>
              <p className="text-muted-foreground">
                {'Preparing for post-quantum security with next-generation encryption algorithms.'}
              </p>
            </SpotlightCard>

            <SpotlightCard className="border-border bg-card p-6">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {'Vision'}
              </div>
              <h3 className="mb-2 text-xl font-bold">{'Decentralized Storage'}</h3>
              <p className="text-muted-foreground">
                {'IPFS and blockchain integration for censorship-resistant code storage.'}
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <SpotlightCard className="mx-auto max-w-4xl border-primary/20 bg-gradient-to-br from-primary/5 to-transparent p-12">
            <div className="text-center">
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">{'Ready to code securely?'}</h2>
              <p className="mb-8 text-balance text-lg text-muted-foreground">
                {'Join thousands of developers who refuse to compromise on privacy.'}
              </p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <SpotlightButton size="lg" className="bg-primary text-primary-foreground transition-all hover:bg-primary/90">
                  <Terminal className="mr-2 h-5 w-5" />
                  Download NeltCode
                </SpotlightButton>
                <SpotlightButton size="lg" variant="outline" className="border-border bg-transparent text-foreground transition-all hover:bg-secondary">
                  Read Documentation
                </SpotlightButton>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Terminal className="h-5 w-5 text-primary" />
                <span className="font-bold">NeltCode</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {'Security-first code editor for the privacy-conscious developer.'}
              </p>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Security
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Roadmap
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    API Reference
                  </a>
                </li>
                <li>
                  <a href="https://github.com/mNelty/neltcode-tui" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Community
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 text-sm font-semibold">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Security Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    License
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>{'© 2026 NeltCode. Built with privacy in mind. Open source and auditable.'}</p>
            <p className="mt-2 text-xs text-primary">{'⚠️ This project is currently under development'}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
