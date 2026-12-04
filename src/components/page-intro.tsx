export default function PageIntro() {
    return (
        <div aria-hidden className='page-intro'>
            <div className='page-intro__panel page-intro__panel--left' />
            <div className='page-intro__panel page-intro__panel--right' />

            <div className='page-intro__content'>
                <svg
                    className='h-12 w-12'
                    viewBox='0 0 64 64'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='7'
                    strokeLinejoin='miter'
                    strokeMiterlimit='10'>
                    <path d='M13 51 32 12 51 51M21.5 38h21' />
                </svg>

                <p className='page-intro__label font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground'>
                    Adrian Drzazgowski
                </p>
            </div>
        </div>
    );
}
