'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Plus, Search, X } from 'lucide-react';

interface Faq {
  _id: string;
  question: string;
  answer: string;
  category: string;
}

const popular = [
  'What is the Vicharanashala internship?',
  'How long is the internship?',
  'Will I get a certificate?',
  'Who can sign the NOC?',
  'What is Rosetta?',
  'Is team formation compulsory?',
];

function useQuestions() {
  const [questions, setQuestions] = useState<Faq[]>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    let active = true;

    async function load() {
      setFailed(false);
      try {
        const response = await fetch('/api/faqs', { signal: controller.signal });
        if (!response.ok) throw new Error('FAQ request failed');
        const result = await response.json();
        if (!Array.isArray(result)) throw new Error('Invalid FAQ result');
        if (active) setQuestions(result);
      } catch {
        if (active) setFailed(true);
      } finally {
        clearTimeout(timeout);
      }
    }

    load();
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  return { questions, failed, retry: () => setAttempt(current => current + 1) };
}

export function QuestionSkeleton() {
  return <div className="glass-card question-skeleton animate-pulse" role="status" aria-label="Loading FAQs" />;
}

function Retry({ retry }: { retry: () => void }) {
  return (
    <div role="alert" className="glass-card text-center p-8">
      We couldn't load the FAQs. <button className="text-blue-700 font-semibold" onClick={retry}>Try again</button>
    </div>
  );
}

function QuestionList({ questions, categories = false }: { questions: Faq[]; categories?: boolean }) {
  return (
    <div className="glass-card questions">
      {questions.map(faq => (
        <details key={faq._id} name="answers">
          <summary>
            <span>{categories && <small>{faq.category}</small>}{faq.question}</span>
            <Plus size={20} />
          </summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function PopularQuestions() {
  const { questions, failed, retry } = useQuestions();
  if (failed) return <Retry retry={retry} />;
  if (!questions) return <QuestionSkeleton />;
  if (!questions.length) return <p>No questions have been published yet.</p>;

  // Keep the preview useful if a coordinator edits or removes a featured FAQ.
  const featured = popular.flatMap(title => questions.filter(q => q.question === title));
  return <QuestionList questions={[...new Set([...featured, ...questions])].slice(0, 6)} />;
}

export function QuestionBrowser() {
  const { questions, failed, retry } = useQuestions();
  const params = useSearchParams();
  const search = params.get('search') ?? '';
  const category = params.get('category') || 'All';
  const categories = [...new Set(questions?.map(q => q.category))].sort();

  // Filter the small public catalog locally. No request or loading state per keystroke.
  function filter(value: string, topic: string) {
    const next = new URLSearchParams();
    if (topic !== 'All') next.set('category', topic);
    if (value) next.set('search', value);
    window.history.replaceState(null, '', next.size ? '/faqs?' + next : '/faqs');
  }

  const terms = search.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const words = terms.filter(word => !['how', 'what', 'when', 'where', 'do', 'does', 'can', 'my', 'is', 'i', 'a', 'the', 'to'].includes(word));
  const score = (faq: Faq) => {
    const title = faq.question.toLowerCase();
    return (title.startsWith(search.toLowerCase().trim()) ? 2 : 0)
      + words.filter(word => title.includes(word)).length;
  };
  const results = questions?.filter(faq => {
    if (category !== 'All' && faq.category !== category) return false;
    const content = [faq.question, faq.category, faq.answer].join(' ').toLowerCase();
    return words.every(word => content.includes(word) || (word.length > 3 && word.endsWith('s') && content.includes(word.slice(0, -1))));
  }).sort((a, b) => score(b) - score(a));

  return (
    <>
      <div className="search-glass" role="search">
        <Search size={22} />
        <input aria-label="Search FAQs" type="text" value={search} maxLength={160}
          onChange={e => filter(e.target.value, category)} placeholder="Search by topic or keyword..." />
        {search && <button aria-label="Clear search" className="icon-button"
          onClick={() => filter('', category)}><X size={18} /></button>}
      </div>

      {failed ? <Retry retry={retry} /> : !results ? <QuestionSkeleton /> : (
        <>
          <div className="filters">
            <label className="topic-select">
              <select aria-label="Filter by category" value={category} onChange={e => filter(search, e.target.value)}>
                <option value="All">All topics</option>
                {category !== 'All' && !categories.includes(category) && <option>{category}</option>}
                {categories.map(topic => <option key={topic}>{topic}</option>)}
              </select>
              <ChevronDown size={17} />
            </label>
            <span aria-live="polite">{results.length} {results.length === 1 ? 'question' : 'questions'}</span>
          </div>
          {results.length ? <QuestionList questions={results} categories /> : (
            <div className="glass-card text-center p-10">
              <h2 className="font-semibold text-lg mb-2">No matching FAQs</h2>
              <button onClick={() => filter('', 'All')} className="text-blue-700 font-medium">Clear filters</button>
            </div>
          )}
          <Link href="/raise-query" className="ask-link">Still need help? Raise a query <ArrowRight size={16} /></Link>
        </>
      )}
    </>
  );
}
