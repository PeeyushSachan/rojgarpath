import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SiteChrome from '@/components/SiteChrome';
import Reveal from '@/components/Reveal';
import { categories, featuredGuides as featured, getPosts, slugify } from '@/data/jobs';

const guideCount = categories.reduce((total, category) => total + getPosts(category).length, 0);

export default function HomePage() {
    return (
        <SiteChrome>
            <Helmet>
                <title>RojgarPath - Indian Government Jobs, Exams and Syllabus Guide</title>
                <meta
                    name="description"
                    content="Compare eligibility, exam patterns, syllabuses and pay for Railway, SSC, UPSC, banking, teaching and state government jobs with links to official notices."
                />
            </Helmet>

            <div className="overflow-hidden border-b border-[#0b2b5b]/10 bg-[#0b2b5b] py-2 text-white">
                <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10 pr-10 motion-reduce:animate-none">
                    {[...featured, ...featured].map(({ title, to }, i) => (
                        <Link key={`${to}-${i}`} to={to} className="whitespace-nowrap text-sm hover:underline">
                            <span className="mr-2 text-[#f0a04b]">/</span>
                            {title}
                        </Link>
                    ))}
                </div>
            </div>

            <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#f7f8fa] via-white to-[#fdf2e3]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#e07b1f]/15 blur-3xl"
                />
                <div className="mx-auto grid w-full max-w-[72rem] gap-10 px-4 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
                    <Reveal>
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#b8600f]">
                            Sarkari Naukri Reference
                        </p>
                        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] text-[#0b2b5b] sm:text-5xl lg:text-6xl">
                            Government exams,{' '}
                            <span className="relative inline-block">
                                documented
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 -bottom-1 h-3 -skew-x-6 bg-[#e07b1f]/35"
                                />
                            </span>
                            <br />
                            step by step.
                        </h1>
                        <p className="mt-5 max-w-[58ch] text-[16px] leading-7 text-slate-600">
                            Compare eligibility, pay and exam patterns across {guideCount} guides.
                            Each guide names its recruitment cycle. Check the official notice for current application dates.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                to="/jobs/police"
                                className="inline-flex items-center gap-2 rounded-md bg-[#0b2b5b] px-5 py-3 text-sm font-semibold text-white transition-transform hover:bg-[#0a2450] active:scale-[0.98]"
                            >
                                Start with Police jobs <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link
                                to="/jobs/ssc"
                                className="inline-flex items-center gap-2 rounded-md border border-[#0b2b5b]/25 px-5 py-3 text-sm font-semibold text-[#0b2b5b] transition-colors hover:border-[#e07b1f] hover:text-[#b8600f]"
                            >
                                Browse SSC exams
                            </Link>
                        </div>
                    </Reveal>

                    <Reveal delay={0.15}>
                        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-[0_18px_40px_-24px_rgba(11,43,91,0.45)]">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Popular exam guides
                            </p>
                            <ul className="mt-4 divide-y divide-slate-200">
                                {featured.map(({ title, category, to }) => {
                                    return (
                                        <li key={to}>
                                            <Link
                                                to={to}
                                                className="group flex items-center justify-between gap-3 py-3"
                                            >
                                                <span>
                                                    <span className="block text-sm font-semibold text-[#0b2b5b] group-hover:text-[#b8600f]">
                                                        {title}
                                                    </span>
                                                    <span className="block text-xs text-slate-500">{category}</span>
                                                </span>
                                                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#e07b1f]" />
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="mx-auto w-full max-w-[72rem] px-4 py-16">
                <h2 className="font-display text-2xl font-bold text-[#0b2b5b] sm:text-3xl">Category handbooks</h2>
                <p className="mt-2 max-w-[56ch] text-sm text-slate-600">
                    Choose a category to browse all its posts or open a guide directly.
                </p>
                <div className="mt-8 space-y-4">
                    {categories.map((c, i) => (
                        <Reveal key={c.slug} delay={i * 0.06}>
                            <div className="flex flex-col gap-3 border-t border-slate-200 py-6 sm:flex-row sm:items-center sm:gap-8">
                                <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-widest text-[#e07b1f]">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <Link to={`/jobs/${c.slug}`} className="group flex items-center gap-3 text-[#0b2b5b] hover:text-[#b8600f]">
                                        <h3 className="font-display text-xl font-bold">{c.name.endsWith('Jobs') ? c.name : c.name + ' Jobs'}</h3>
                                        <span className="shrink-0 text-xs text-slate-500">
                                            {getPosts(c).length} {getPosts(c).length === 1 ? 'guide' : 'guides'}
                                        </span>
                                        <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#e07b1f]" />
                                    </Link>
                                    <p className="mt-1 text-sm text-slate-600">{c.tagline}</p>
                                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#0b2b5b]">
                                        {getPosts(c).slice(0, 4).map(post => (
                                            <Link key={post.title} to={`/jobs/${c.slug}/${slugify(post.title)}`}
                                                className="underline decoration-slate-300 underline-offset-4 hover:text-[#b8600f]">
                                                {post.title}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>
        </SiteChrome>
    );
}
