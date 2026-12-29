import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, Clock3, Feather, GraduationCap, Search, ChevronDown } from 'lucide-react';
import Navbar, { Brand } from '@/components/Navbar';
import { PopularQuestions } from '@/components/Questions';
import Atmosphere from '@/components/Atmosphere';
import './home.css';

const actions = [
  { href: '/faqs', icon: BookOpen, label: 'Browse FAQs', detail: 'Find answers by topic' },
  { href: '/raise-query', icon: Feather, label: 'Raise a query', detail: 'Contact a coordinator' },
  { href: '/query-status', icon: Clock3, label: 'Track a query', detail: 'View progress and replies' },
];

const stages = [
  ['Before you begin', 'Check your selection, accept the offer and prepare your documents.', 'Selection & Offer Letter', 'NOC', 'Timing and Dates'],
  ['During the internship', 'Follow your training, meet your team and keep your journal up to date.', 'Phase 1 & ViBe Platform', 'Team Formation', 'Rosetta Journal'],
  ['Completing your work', 'Review project expectations and check how to earn your certificate.', 'Work & Mentorship', 'Certificate'],
];

function topic(category: string) {
  return { pathname: '/faqs', query: { category } };
}

export default function HomePage() {
  return (
    <div className="cinema">
      <Navbar />
      <main>
        <section className="scene">
          <Image src="/handbook.webp" alt="" priority width={1254} height={1254} className="handbook" unoptimized />
          <Atmosphere />
          <div className="frame">
            <div className="intro">
              <div className="kicker">Vicharanashala · IIT Ropar</div>
              <h1>Internship<br /><em>Support</em></h1>
              <p>Find answers, ask a coordinator and track your queries throughout your internship.</p>
              <form action="/faqs" role="search">
                <Search size={21} />
                <input name="search" type="search" placeholder="Search internship FAQs..." aria-label="Search internship FAQs" maxLength={160} />
                <button aria-label="Search FAQs"><ArrowRight /></button>
              </form>
              <div className="trending">
                <span>Popular</span>
                {['NOC', 'Certificate', 'Rosetta Journal'].map(name => <Link key={name} href={topic(name)}>{name}</Link>)}
              </div>
            </div>
          </div>
          <a href="#explore" className="scroll-cue" aria-label="Explore support options"><ChevronDown size={20} /></a>
        </section>
        <nav id="explore" className="quick frame" aria-label="Support options">
          {actions.map(({href, icon: Icon, label, detail}) => (
            <Link key={href} href={href}>
              <Icon strokeWidth={1.35} size={32} />
              <div><strong>{label}</strong><span>{detail}</span></div>
              <ArrowUpRight size={19} />
            </Link>
          ))}
        </nav>
        <section className="guide frame">
          <div className="orbit" aria-hidden="true">
            <i /><i /><i /><i />
            <GraduationCap size={95} strokeWidth={1} />
          </div>
          <div>
            <div className="kicker">Internship guide</div>
            <h2>From offer to <em>certificate</em></h2>
            {stages.map(([title, detail, ...categories], index) => (
              <div key={title} className="stage">
                <span>0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  <div>{categories.map(name => <Link key={name} href={topic(name)}>{name}<ArrowUpRight size={13} /></Link>)}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="answers">
          <div className="frame">
            <div>
              <div className="kicker">Knowledge base</div>
              <h2>Popular <em>questions</em></h2>
              <Link className="gold-link" href="/faqs">View all FAQs <ArrowRight size={17} /></Link>
            </div>
            <PopularQuestions />
          </div>
        </section>
        <section className="contact frame">
          <div className="kicker">Coordinator support</div>
          <h2>Still need <em>help?</em></h2>
          <p>Send your question to the team. You can follow the conversation from your dashboard.</p>
          <div>
            <Link className="primary-button" href="/raise-query">Raise a query <ArrowUpRight size={17} /></Link>
            <Link className="gold-link" href="/query-status">Track a query <ArrowRight size={17} /></Link>
          </div>
        </section>
      </main>
      <footer className="frame">
        <Brand />
        <span>© {new Date().getFullYear()} Vicharanashala · IIT Ropar</span>
        <Link href="/suggest-faq">Suggest FAQ</Link>
        <a href="https://samagama.in/internship/faq" target="_blank" rel="noreferrer">Samagama FAQ ↗</a>
        <Link href="/admin/login">Admin sign in</Link>
      </footer>
    </div>
  );
}
