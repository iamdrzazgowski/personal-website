'use client';

import { useGSAP } from '@gsap/react';
import type { ReactNode } from 'react';
import { useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

interface SectionProps {
    index: number;
    label: string;
    children: ReactNode;
}

export default function Section({ index, label, children }: SectionProps) {
    const rootRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            if (prefersReducedMotion()) return;

            let cancelled = false;
            let ctx: { revert: () => void } | undefined;

            void Promise.all([
                import('gsap'),
                import('gsap/ScrollTrigger'),
            ]).then(([gsapModule, scrollTriggerModule]) => {
                if (cancelled || !rootRef.current) return;
                const root = rootRef.current;
                const gsap = gsapModule.default;
                const { ScrollTrigger } = scrollTriggerModule;
                gsap.registerPlugin(ScrollTrigger);

                ctx = gsap.context(() => {
                    const scrollTrigger = {
                        trigger: root,
                        start: 'top 85%',
                        once: true,
                    };
                    const reveals = root.querySelectorAll('.reveal');
                    const revealLines =
                        root.querySelectorAll('.reveal-line > span');
                    const rules = root.querySelectorAll('.reveal-rule');

                    if (reveals.length) {
                        gsap.from(reveals, {
                            opacity: 0,
                            y: 24,
                            duration: 0.8,
                            ease: 'power3.out',
                            stagger: 0.09,
                            scrollTrigger,
                        });
                    }

                    if (revealLines.length) {
                        gsap.from(revealLines, {
                            yPercent: 115,
                            duration: 0.9,
                            ease: 'power3.out',
                            stagger: 0.08,
                            scrollTrigger,
                        });
                    }

                    if (rules.length) {
                        gsap.from(rules, {
                            scaleX: 0,
                            transformOrigin: 'left center',
                            duration: 1.1,
                            ease: 'power3.inOut',
                            scrollTrigger,
                        });
                    }
                }, rootRef);
            });

            return () => {
                cancelled = true;
                ctx?.revert();
            };
        },
        { scope: rootRef },
    );

    return (
        <section ref={rootRef} className='pt-8 pb-20 md:pt-10 md:pb-28'>
            <div className='reveal mb-10 flex items-baseline gap-3 md:mb-14'>
                <span className='font-mono text-[11px] tracking-[0.08em] text-muted-foreground'>
                    {String(index).padStart(2, '0')}
                </span>
                <span className='font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground'>
                    / {label}
                </span>
                <span
                    aria-hidden
                    className='reveal-rule h-px flex-1 self-center bg-(--subtle-border)'
                />
            </div>
            {children}
        </section>
    );
}
