import type { Metadata } from 'next';
import { Geist_Mono, Space_Grotesk } from 'next/font/google';
import PageIntro from '@/components/page-intro';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    variable: '--font-space-grotesk',
    weight: ['300', '400', '500', '600', '700'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Fullstack Developer | Adrian Drzazgowski',
    description:
        'Fullstack Developer based in Lublin, Poland. I build fast, scalable and user-focused web applications using React, Next.js.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang='en'
            className={`${spaceGrotesk.variable} ${geistMono.variable}`}
            suppressHydrationWarning>
            <head>
                <script
                    // biome-ignore lint/security/noDangerouslySetInnerHtml: static inline script, no user input, needed to avoid a theme flash before paint
                    dangerouslySetInnerHTML={{
                        __html: `(function(){try{var s=localStorage.getItem('theme:v1')||localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`,
                    }}
                />
            </head>
            <body className='font-sans antialiased bg-background text-foreground'>
                <PageIntro />
                {children}
            </body>
        </html>
    );
}
