'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  MessageCircle, Mail, X, ChevronUp,
} from 'lucide-react';

export default function FloatingActions() {
  const [isOpen, setIsOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Show scroll-to-top button after scrolling 400 px
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const buttons = [
    {
      id: 'enquiry',
      label: 'Send Enquiry',
      href: '/contact',
      bg: 'bg-orange-500 hover:bg-orange-600',
      icon: <Mail className="w-5 h-5 text-white" />,
    },
  ];

  return (
    <>
      {/* FAB Stack — fixed right side */}
      <div
        className="fixed right-4 bottom-20 sm:bottom-6 z-50 flex flex-col items-center gap-3"
        aria-label="Quick contact options"
      >
        {/* Action buttons — visible when open */}
        <div
          className={`flex flex-col items-center gap-3 transition-all duration-300 ${
            isOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
          aria-hidden={!isOpen}
        >
          {buttons.map((btn) => (
            <Link
              key={btn.id}
              href={btn.href}
              aria-label={btn.label}
              title={btn.label}
              className={`w-12 h-12 rounded-full ${btn.bg} flex items-center justify-center shadow-lg shadow-black/20 transition-all duration-200 hover:scale-110 active:scale-95`}
              onClick={() => setIsOpen(false)}
            >
              {btn.icon}
            </Link>
          ))}
        </div>

        {/* Toggle button (open/close) */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close quick actions' : 'Open quick actions'}
          aria-expanded={isOpen}
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl shadow-black/25 transition-all duration-300 hover:scale-110 active:scale-95 ${
            isOpen
              ? 'bg-rose-500 hover:bg-rose-600 rotate-0'
              : 'bg-brand-600 hover:bg-brand-700'
          }`}
        >
          <span
            className={`transition-transform duration-300 ${isOpen ? 'rotate-0' : 'rotate-0'}`}
          >
            {isOpen ? (
              <X className="w-5 h-5 text-white" />
            ) : (
              <MessageCircle className="w-5 h-5 text-white" />
            )}
          </span>
        </button>
      </div>

      {/* Scroll-to-top button — separate, bottom-left */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed right-4 bottom-6 sm:bottom-20 z-40 w-10 h-10 rounded-full bg-teal-600 hover:bg-teal-700 flex items-center justify-center shadow-lg shadow-black/20 transition-all duration-300 hover:scale-110 active:scale-95 ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-5 h-5 text-white" />
      </button>

      {/* Backdrop — closes menu on outside click */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
