import Link from 'next/link';
import { ArrowRight, ArrowUpRight, GraduationCap, Search } from 'lucide-react';
import Navbar from '@/components/Navbar';
import ActionArt from '@/components/ActionArt';
import { PopularQuestions } from '@/components/Questions';

const shortcuts = [
  { href: '/faqs', kind: 'book', title: 'Browse FAQs', description: 'Explore answers by topic.' },
  { href: '/raise-query', kind: 'message', title: 'Raise a query', description: 'Get help from a coordinator.' },
  { href: '/query-status', kind: 'clock', title: 'Track a query', description: 'Check your status and replies.' },
] as const;

const topics = [
  ['Certificates', 'Certificate'],
  ['NOC', 'NOC'],
  ['Rosetta Journal', 'Rosetta Journal'],
  ['Team formation', 'Team Formation'],
];

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="home">
        <section className="hero">
          <div className="eyebrow">
            <GraduationCap size={19} /> Vicharanashala <span>·</span> IIT Ropar
          </div>
          <h1>How can we <span>help?</span></h1>
          <p>Find answers and get support for your internship.</p>
          <form action="/faqs" role="search" className="search-glass">
            <Search size={23} />
            <input type="search" name="search" aria-label="Search internship FAQs"
              placeholder="Search internship FAQs..." maxLength={160} />
            <button type="submit" className="primary-button" aria-label="Search FAQs">
              <ArrowRight size={23} />
            </button>
          </form>
          <div className="topics">
            <span>Popular</span>
            {topics.map(([name, category]) => (
              <Link href={{ pathname: '/faqs', query: { category } }} key={category}>{name}</Link>
            ))}
          </div>
        </section>

        <nav aria-label="Support options" className="shortcuts">
          {shortcuts.map(({ href, title, kind, description }) => (
            <Link href={href} className={`shortcut glass-card ${kind}`} key={href}>
              <ActionArt kind={kind} />
              <span className="shortcut-arrow"><ArrowUpRight size={19} /></span>
              <div>
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </Link>
          ))}
        </nav>

        <section className="popular">
          <div className="section-title">
            <h2>Popular questions</h2>
            <Link href="/faqs">View all FAQs <ArrowRight size={16} /></Link>
          </div>
          <PopularQuestions />
        </section>
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Vicharanashala Lab for Education Design, IIT Ropar</span>
        <div>
          <a href="https://samagama.in/internship/faq" target="_blank" rel="noreferrer">
            Samagama FAQ <ArrowUpRight size={14} />
          </a>
          <Link href="/admin/login">Admin sign in</Link>
        </div>
      </footer>
    </>
  );
}
