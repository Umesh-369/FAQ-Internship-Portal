'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { ArrowUpRight, LayoutDashboard, LogOut, Menu, X } from 'lucide-react';

const links = [
  ['/', 'Home'],
  ['/faqs', 'Browse FAQs'],
  ['/raise-query', 'Raise query'],
  ['/query-status', 'Track query'],
  ['/suggest-faq', 'Suggest FAQ'],
];

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Vicharanashala home">
      <Image src="/vicharanashala.png" width={696} height={205} alt="Vicharanashala Lab for Education Design, IIT Ropar" priority unoptimized />
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const admin = session?.user?.role === 'admin';

  return (
    <header className="nav-wrap" onKeyDown={event => {
      if (event.key === 'Escape') setOpen(false);
    }}>
      <div className="glass-nav">
        <Brand />
        <nav id="navigation" className={open ? 'portal-links expanded' : 'portal-links'} aria-label="Main">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              aria-current={pathname === href ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          {session?.user ? (
            <>
              <Link className="primary-button" href={admin ? '/admin/dashboard' : '/dashboard'}>
                <LayoutDashboard size={16} /> {admin ? 'Console' : 'Dashboard'}
              </Link>
              <button className="icon-button" aria-label="Sign out" title="Sign out"
                onClick={() => signOut({ redirectTo: '/' })}>
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link className="sign-in" href="/login">Sign in</Link>
              <Link className="primary-button" href="/register">Register <ArrowUpRight size={17} /></Link>
            </>
          )}
          <button className="menu-toggle icon-button" aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
