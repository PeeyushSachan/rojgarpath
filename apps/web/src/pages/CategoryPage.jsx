import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ChevronDown, ChevronRight, Search, X } from 'lucide-react';
import SiteChrome from '@/components/SiteChrome';
import PostTemplate from '@/components/PostTemplate';
import { useSidebar } from '@/components/SidebarProvider';
import { findPost, getCategory, getPosts, slugify } from '@/data/jobs';
import { loadPost } from '@/data/postLoader';

export default function CategoryPage() {
    const { category, post: postSlug } = useParams();
    const { open, setOpen } = useSidebar();
    const [filter, setFilter] = useState('');
    const [collapsed, setCollapsed] = useState({});
    const [page, setPage] = useState(null);

    // Close the sidebar drawer whenever the category changes
    useEffect(() => {
        setOpen(false);
        setFilter('');
        setCollapsed({});
    }, [category, setOpen]);

    useEffect(() => {
        let cancelled = false;
        setPage(null);

        async function loadPage() {
            const cat = getCategory(category);
            const selected = postSlug && findPost(cat, postSlug);
            const postMeta = selected || getPosts(cat)[0];
            if (!postMeta) {
                setPage({ cat: null });
                return;
            }

            const slug = slugify(postMeta.title);
            const postData = await loadPost(cat.slug, slug);
            const group = cat.groups.find(g => g.posts.includes(postMeta));
            if (!cancelled) setPage({ cat, group, postMeta, postData: postData ?? postMeta });
        }

        loadPage().catch(error => {
            if (cancelled) return;
            console.error('Failed to load category:', error);
            setPage({ error: 'Failed to load category data. Please try again.' });
        });
        return () => {
            cancelled = true;
        };
    }, [category, postSlug]);

    // Show loading state while categories or posts are being loaded
    if (!page) {
        return (
            <SiteChrome>
                <div className="mx-auto flex w-full max-w-[90rem] gap-0 px-4 py-16 lg:px-4">
                    <div className="flex w-full items-center justify-center">
                        <div className="space-y-4 text-center">
                            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-300 border-t-[#0b2b5b]" />
                            <p className="text-slate-600">Loading category data...</p>
                        </div>
                    </div>
                </div>
            </SiteChrome>
        );
    }

    // Show error state if loading failed
    if (page.error) {
        return (
            <SiteChrome>
                <div className="mx-auto flex w-full max-w-[90rem] gap-0 px-4 py-16 lg:px-4">
                    <div className="flex w-full items-center justify-center">
                        <div className="space-y-4 rounded-md border border-red-300 bg-red-50 p-6 text-center">
                            <p className="font-semibold text-red-900">{page.error}</p>
                            <button
                                onClick={() => window.location.reload()}
                                className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                            >
                                Reload Page
                            </button>
                        </div>
                    </div>
                </div>
            </SiteChrome>
        );
    }

    const { cat, group, postMeta, postData } = page;
    if (!cat) return <Navigate to="/" replace />;

    const q = filter.trim().toLowerCase();

    return (
        <SiteChrome>
            <div className="flex w-full justify-center bg-[#f3f5f9] lg:px-4">
                {open && (
                    <button
                        type="button"
                        aria-label="Close sidebar"
                        onClick={() => setOpen(false)}
                        className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
                    />
                )}

                <aside
                    className={`fixed inset-y-0 left-0 z-50 w-[19rem] max-w-[85vw] shrink-0 overflow-y-auto border-r border-slate-200 bg-slate-50 px-4 py-7 transition-transform lg:sticky lg:top-28 lg:z-0 lg:h-[calc(100vh-7rem)] lg:translate-x-0 lg:border-0 lg:bg-transparent ${
                        open ? 'translate-x-0' : '-translate-x-full'
                    }`}
                >
                    <div className="mb-4 flex items-center justify-between">
                        <p className="font-display text-sm font-bold uppercase tracking-wider text-[#0b2b5b]">
                            {cat?.name || 'Category'} Tutorial
                        </p>
                        <button type="button" onClick={() => setOpen(false)} className="lg:hidden" aria-label="Close">
                            <X className="h-5 w-5 text-slate-600" />
                        </button>
                    </div>

                    <div className="relative mb-4">
                        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <input
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            placeholder="Filter posts"
                            aria-label="Filter posts in sidebar"
                            className="h-11 w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 text-sm outline-none focus:border-[#0b2b5b]"
                        />
                    </div>

                    {cat?.groups?.map((g) => {
                        const items = g?.posts?.filter((p) => (p.searchText || p.title).toLowerCase().includes(q)) || [];
                        if (items.length === 0) return null;
                        const isClosed = collapsed[g.name];
                        return (
                            <div key={g.name} className="mb-3">
                                <button
                                    type="button"
                                    onClick={() => setCollapsed((c) => ({ ...c, [g.name]: !c[g.name] }))}
                                    className="flex w-full items-center justify-between rounded-md bg-[#0b2b5b] px-3 py-2.5 text-left text-xs font-semibold uppercase tracking-wider text-white"
                                >
                                    {g.name}
                                    {isClosed ? <ChevronRight className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                                </button>
                                {!isClosed && (
                                    <ul className="mt-1 border-l border-slate-200 pl-2">
                                        {items.map((p) => {
                                            const active = p === postMeta;
                                            return (
                                                <li key={p.title}>
                                                    <Link
                                                        to={`/jobs/${cat?.slug}/${slugify(p.title)}`}
                                                        aria-current={active ? 'page' : undefined}
                                                        onClick={() => setOpen(false)}
                                                        className={`block rounded px-3 py-2.5 text-sm ${
                                                            active
                                                                ? 'bg-[#e07b1f]/15 font-semibold text-[#b8600f]'
                                                                : 'text-slate-700 hover:bg-slate-200/60'
                                                        }`}
                                                    >
                                                        {p.title}
                                                    </Link>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                )}
                            </div>
                        );
                    })}
                    {q && cat?.groups?.every((g) => g?.posts?.every((p) => !(p.searchText || p.title).toLowerCase().includes(q))) && (
                        <p className="px-1 text-sm text-slate-500">No post matches &quot;{filter}&quot;.</p>
                    )}
                </aside>

                <PostTemplate post={postData} cat={cat} group={group.name} postMeta={postMeta} />
            </div>
        </SiteChrome>
    );
}
