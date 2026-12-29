import { Suspense } from 'react';
import { BookOpen } from 'lucide-react';
import Navbar from '@/components/Navbar';
import { QuestionBrowser, QuestionSkeleton } from '@/components/Questions';

export default function FaqsPage() {
  return (
    <>
      <Navbar />
      <main className="faq-browser">
        <header>
          <div className="eyebrow"><BookOpen size={16} /> Internship guide</div>
          <h1>Frequently asked questions</h1>
        </header>
        <Suspense fallback={<QuestionSkeleton />}>
          <QuestionBrowser />
        </Suspense>
      </main>
    </>
  );
}
