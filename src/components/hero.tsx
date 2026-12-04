import { links } from '@/data/links';

export default function Hero() {
    return (
        <section className='flex min-h-dvh flex-col justify-between py-14 md:py-20'>
            <p className='hero-meta font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground'>
                Fullstack Developer
            </p>

            <h1 className='font-display font-medium uppercase text-[clamp(3.5rem,13vw,10.5rem)] leading-[0.84] tracking-[-0.045em]'>
                <span className='hero-line'>
                    <span>Adrian</span>
                </span>
                <span className='hero-line'>
                    <span>Drzazgowski</span>
                </span>
            </h1>

            <div className='flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10'>
                <p className='hero-copy max-w-[42ch] text-[15px] leading-[1.6] text-foreground/85 md:text-[17px]'>
                    I build fast, scalable and user-focused web applications
                    using React, Next.js and TypeScript.
                </p>

                <div className='flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground'>
                    {links.map((link, i) => {
                        const isExternal = link.href.startsWith('http');
                        return (
                            <a
                                key={link.label}
                                href={link.href}
                                target={isExternal ? '_blank' : undefined}
                                rel={
                                    isExternal
                                        ? 'noopener noreferrer'
                                        : undefined
                                }
                                className='hero-link inline-block transition-colors duration-200 hover:text-foreground'
                                style={{
                                    animationDelay: `${0.68 + i * 0.07}s`,
                                }}>
                                [{` ${link.label.toUpperCase()} `}]
                            </a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
