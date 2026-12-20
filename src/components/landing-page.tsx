
'use client'

import { useAuth, UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, CirclePlay,
  Command, FileText, Layers3, Plus, Sparkles, Workflow, Zap,
} from 'lucide-react'

const flowSteps = [
  { icon: '✉', name: 'New email received', app: 'Gmail', tone: 'coral' },
  { icon: '✦', name: 'Understand the request', app: 'Sktechy AI', tone: 'violet' },
  { icon: '◈', name: 'Create a support ticket', app: 'Linear', tone: 'blue' },
]

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
    </span>
  )
}

function FlowPreview() {
  return (
    <div className="flow-window" aria-label="Example visual workflow builder">
      <div className="window-topbar">
        <div className="window-dots"><i /><i /><i /></div>
        <div className="window-crumb">
          My workspace <span>/</span> <b>Support inbox, on autopilot</b>
        </div>
        <button className="publish-button" type="button">
          Publish <ArrowUpRight size={13} />
        </button>
      </div>

      <div className="canvas">
        <div className="canvas-toolbar">
          <span><Workflow size={15} /> Workflow</span>
          <span className="toolbar-dim">Last edited just now</span>
          <div className="canvas-tools">
            <button aria-label="Zoom out" type="button">−</button>
            <span>100%</span>
            <button aria-label="Zoom in" type="button">+</button>
          </div>
        </div>

        <div className="flow-content">
          <div className="flow-caption">
            <span className="live-dot" /> RUNNING AUTOMATION
          </div>

          {flowSteps.map((step, index) => (
            <div className="step-group" key={step.name}>
              <div className="flow-node">
                <div className={`step-icon ${step.tone}`}>{step.icon}</div>
                <div className="step-copy">
                  <small>{index === 0 ? 'TRIGGER' : 'ACTION'}</small>
                  <strong>{step.name}</strong>
                  <span>{step.app}</span>
                </div>
                <Check className="step-check" size={15} />
              </div>

              {index < flowSteps.length - 1 && (
                <div className="connector"><span /></div>
              )}
            </div>
          ))}

          <button className="add-step" type="button">
            <Plus size={14} /> Add a step
          </button>
        </div>

        <div className="ai-nudge">
          <span className="nudge-icon"><Sparkles size={14} /></span>
          <span>
            <b>Made with AI</b>
            <small>Every step, just how you described it.</small>
          </span>
          <ArrowUpRight size={14} />
        </div>

        <div className="canvas-zoom">⌖</div>
      </div>

      <div className="window-status">
        <span><span className="live-dot" /> All systems operational</span>
        <span>3 steps <i /> 2 apps connected</span>
      </div>
    </div>
  )
}

export function LandingPage() {
  const { isLoaded, isSignedIn } = useAuth()
  const router = useRouter()

  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')

  const authHref = isSignedIn ? '/studio' : '/sign-up'

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isLoaded) return

    router.push(isSignedIn ? '/studio' : '/sign-up')
  }

  return (
    <main>
      <div className="announcement">
        <span className="announcement-tag">JUST LANDED</span>
        <span>Meet the new way to build with AI</span>
        <a href="#features">Take a look <ArrowRight size={13} /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Sktechy home">
          <BrandMark />
          <span>sktechy</span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav
          className={menuOpen ? 'main-nav nav-open' : 'main-nav'}
          aria-label="Main navigation"
        >
          <a href="#platform" onClick={() => setMenuOpen(false)}>
            Platform <ChevronDown size={13} />
          </a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>
            Resources <ChevronDown size={13} />
          </a>
        </nav>

        <div className="header-actions">
          {isLoaded && (
            isSignedIn ? (
              <>
                <Link className="button button-dark header-cta" href="/studio">
                  Open Studio <ArrowUpRight size={15} />
                </Link>
                <UserButton />
              </>
            ) : (
              <>
                <Link className="login-link" href="/sign-in">
                  Log in
                </Link>

                <Link className="button button-dark header-cta" href="/sign-up">
                  Start building <ArrowUpRight size={15} />
                </Link>
              </>
            )
          )}
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-mark"><Sparkles size={13} /></span>
            YOUR IDEAS, IN MOTION
          </div>

          <h1>
            Less busywork.<br />
            More <span className="hero-highlight">brilliant.</span>
          </h1>

          <p className="hero-subtitle">
            Build AI-powered tools and automations by simply describing what you need.
            No code, no complexity. Just <em>“oh, that was easy.”</em>
          </p>

          <form className="signup-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="work-email">
              Your work email
            </label>

            <input
              id="work-email"
              type="email"
              placeholder="Enter your work email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <button
              className="button button-dark"
              type="submit"
              disabled={!isLoaded}
            >
              {isSignedIn ? (
                <>Open Studio <ArrowRight size={15} /></>
              ) : (
                <>Get started <ArrowRight size={15} /></>
              )}
            </button>
          </form>

          <div className="hero-proof">
            <span className="avatar-stack">
              <i>J</i><i>M</i><i>A</i><i>+</i>
            </span>
            <span><b>1,200+</b> curious builders already here</span>
            <span className="proof-divider" />
            <span className="free-note"><Check size={13} /> Free to start</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />

          <div className="floating-note note-top">
            <span className="note-spark"><Sparkles size={14} /></span>
            <span>
              <b>Built from a sentence</b>
              <small>AI did the heavy lifting</small>
            </span>
          </div>

          <FlowPreview />

          <div className="floating-note note-bottom">
            <span className="note-check"><Check size={14} /></span>
            <span>
              <b>It just works</b>
              <small>Workflow is live</small>
            </span>
          </div>

          <span className="tiny-star star-one">✳</span>
          <span className="tiny-star star-two">✳</span>
        </div>
      </section>

      <section className="integration-strip" aria-label="Connect your favorite apps">
        <span>YOUR TOOLS, ALL TOGETHER</span>
        <div className="integration-logos">
          <b className="logo-slack"><i>✣</i> slack</b>
          <b className="logo-notion"><i>N</i> notion</b>
          <b className="logo-sheets"><i>▦</i> sheets</b>
          <b className="logo-discord"><i>◉</i> discord</b>
          <b className="logo-hubspot"><i>⬡</i> hubspot</b>
          <b className="logo-plus">and 500+ more</b>
        </div>
      </section>

      <section className="section-intro" id="platform">
        <span className="section-kicker">A BETTER WAY TO GET THINGS DONE</span>
        <h2>
          Your work has a new<br className="desktop-break" /> <span>sidekick.</span>
        </h2>
        <p>
          Sktechy brings your ideas, AI, and favorite apps into one simple workspace.
          You imagine it. Your sidekick builds it.
        </p>
      </section>

      <section className="feature-grid" id="features">
        <article className="feature-card feature-main">
          <div className="feature-text">
            <span className="feature-icon icon-sun"><Sparkles size={17} /></span>
            <span className="feature-label">01 — DESCRIBE IT</span>
            <h3>Start with a sentence.<br />Not a blank canvas.</h3>
            <p>
              Tell Sktechy what you want to happen. Your AI sidekick figures out
              the steps and builds a working flow you can make your own.
            </p>
            <a href="#how-it-works">See how it works <ArrowRight size={14} /></a>
          </div>

          <div className="chat-demo">
            <div className="chat-header">
              <span className="chat-ai-icon"><Sparkles size={14} /></span>
              <span><b>Sktechy AI</b><small>Your build buddy</small></span>
              <span className="chat-menu">···</span>
            </div>

            <div className="chat-bubble user-bubble">
              When a new lead fills out our form, add them to HubSpot and let sales know in Slack.
            </div>

            <div className="chat-response">
              <span className="response-spark"><Sparkles size={13} /></span>
              <p>On it! I connected your form to HubSpot and Slack.</p>

              <div className="mini-step">
                <span className="mini-logo form-logo">F</span>
                <span>New form response</span>
                <Check size={13} />
              </div>

              <div className="mini-step">
                <span className="mini-logo hub-logo">⬡</span>
                <span>Create HubSpot contact</span>
                <Check size={13} />
              </div>

              <div className="mini-step">
                <span className="mini-logo slack-logo">✣</span>
                <span>Notify #sales</span>
                <Check size={13} />
              </div>

              <button type="button">Looks good <ArrowRight size={12} /></button>
            </div>

            <div className="chat-input">
              Ask Sktechy to build anything...
              <span><ArrowUpRight size={13} /></span>
            </div>
          </div>
        </article>

        <article className="feature-card feature-flow">
          <div className="feature-text">
            <span className="feature-icon icon-blue"><Workflow size={17} /></span>
            <span className="feature-label">02 — MAKE IT YOURS</span>
            <h3>Visual when you want it.<br />Invisible when you don&apos;t.</h3>
            <p>
              Peek under the hood, fine-tune every detail, or let your workflow
              run quietly in the background.
            </p>
            <a href="#how-it-works">Explore the builder <ArrowRight size={14} /></a>
          </div>

          <div className="mini-flow">
            <div className="mini-flow-node">
              <span className="mini-node-icon trigger-icon">✉</span>
              <span><small>TRIGGER</small><b>New form response</b></span>
              <Check size={13} />
            </div>
            <div className="mini-connector" />
            <div className="mini-flow-node">
              <span className="mini-node-icon action-icon">⬡</span>
              <span><small>ACTION</small><b>Add to HubSpot</b></span>
              <Check size={13} />
            </div>
            <div className="mini-connector" />
            <div className="mini-flow-node">
              <span className="mini-node-icon notify-icon">✣</span>
              <span><small>ACTION</small><b>Send Slack message</b></span>
              <Check size={13} />
            </div>
          </div>
        </article>

        <article className="feature-card feature-connections">
          <div className="feature-text">
            <span className="feature-icon icon-pink"><Layers3 size={17} /></span>
            <span className="feature-label">03 — BRING IT TOGETHER</span>
            <h3>Your apps,<br />in sync at last.</h3>
            <p>
              Connect the tools you already love. Sktechy handles the handoffs,
              so you can stay in your flow.
            </p>
            <a href="#integrations">Browse integrations <ArrowRight size={14} /></a>
          </div>

          <div className="app-constellation">
            <div className="constellation-line line-a" />
            <div className="constellation-line line-b" />
            <div className="constellation-line line-c" />
            <span className="app-node node-form">F</span>
            <span className="app-node node-slack">✣</span>
            <span className="app-node node-hub">⬡</span>
            <span className="app-node node-mail">✉</span>
            <span className="app-node node-sheet">▦</span>
            <span className="app-node node-ai"><Sparkles size={22} /></span>
            <span className="connection-label">500+ connections</span>
          </div>
        </article>
      </section>

      <section className="quote-section" id="how-it-works">
        <div className="quote-mark">“</div>
        <blockquote>
          Finally, a tool that feels like it&apos;s on <span>my team.</span>
        </blockquote>
        <div className="quote-attribution">
          <span className="quote-avatar">M</span>
          <span><b>Morgan Lee</b><small>Founder, Goodkind Studio</small></span>
          <div className="quote-stars" aria-label="5 out of 5 stars">★★★★★</div>
        </div>
        <div className="quote-decoration">
          <span>made for makers</span>
          <ArrowDown size={16} />
        </div>
      </section>

      <section className="steps-section">
        <div className="steps-heading">
          <span className="section-kicker">THREE STEPS. ZERO SPREADSHEETS.</span>
          <h2>From “what if”<br />to <span>“it&apos;s done.”</span></h2>
        </div>

        <div className="steps-list">
          <div className="step-item">
            <span className="step-number">01</span>
            <div>
              <h3>Tell us what you&apos;re thinking</h3>
              <p>Big idea, tiny task, messy process. Just put it into words.</p>
            </div>
            <span className="step-decoration"><FileText size={19} /></span>
          </div>

          <div className="step-item">
            <span className="step-number">02</span>
            <div>
              <h3>Let your AI sidekick build</h3>
              <p>Sktechy turns your description into a workflow in seconds.</p>
            </div>
            <span className="step-decoration"><Command size={19} /></span>
          </div>

          <div className="step-item">
            <span className="step-number">03</span>
            <div>
              <h3>Get back to the good stuff</h3>
              <p>Switch it on and let the busywork take care of itself.</p>
            </div>
            <span className="step-decoration"><Zap size={19} /></span>
          </div>
        </div>
      </section>

      <section className="final-cta" id="get-started">
        <div className="cta-spark"><Sparkles size={19} /></div>
        <span className="section-kicker">YOUR NEXT GREAT IDEA IS WAITING</span>
        <h2>Make room for<br /><span>what matters.</span></h2>
        <p>Start with one small thing. See where your ideas take you.</p>

        <Link className="button button-dark cta-button" href={authHref}>
          {isSignedIn ? 'Open Studio' : 'Get started'}
          <ArrowRight size={16} />
        </Link>

        <small className="cta-footnote">
          <Check size={13} /> Free to start. No code. No credit card.
        </small>
        <span className="cta-side-note">A LITTLE MORE<br />YOU, EVERY DAY</span>
      </section>

      <footer className="site-footer" id="integrations">
        <a className="brand" href="#top">
          <BrandMark />
          <span>sktechy</span>
        </a>
        <span>Built for the things you&apos;d rather be doing.</span>
        <div>
          <a href="#features">Platform</a>
          <a href="#faq">FAQ</a>
          <a href="mailto:hello@sktechy.com">
            Say hello <ArrowUpRight size={12} />
          </a>
        </div>
        <span className="copyright">© 2026 Sktechy</span>
      </footer>
    </main>
  )
}
