import { useParams, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { getBlogPostBySlug } from '../data/blogPosts';
import IntermediateCTA from '../components/IntermediateCTA';

const BlogPost = () => {
    const { slug } = useParams<{ slug: string }>();
    const post = slug ? getBlogPostBySlug(slug) : undefined;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!post) {
        return <Navigate to="/blog" replace />;
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <>
            {/* SEO Meta Tags */}
            <title>{post.title} | Shopeess</title>
            <meta name="description" content={post.excerpt} />
            <meta property="og:title" content={post.title} />
            <meta property="og:description" content={post.excerpt} />
            <meta property="og:image" content={post.image} />
            <meta property="og:type" content="article" />
            <meta name="twitter:card" content="summary_large_image" />

            <div className="min-h-screen bg-background">
                {/* Hero Section */}
                <section className="relative py-20 lg:py-32 bg-navy text-white overflow-hidden">
                    <div className="absolute -top-12 -right-12 size-96 bg-accent/20 rounded-full blur-[120px]"></div>
                    <div className="absolute -bottom-10 -left-10 size-64 bg-white/5 rounded-full blur-[100px]"></div>

                    <div className="container mx-auto px-6 lg:px-40 relative z-10">
                        <div className="max-w-4xl mx-auto">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="px-4 py-1.5 bg-accent text-white text-[10px] font-black uppercase tracking-[0.15em] rounded-full">
                                    {post.category}
                                </span>
                                <span className="text-white/60 text-sm font-semibold tracking-wider">
                                    {formatDate(post.date)} {post.readingTime && `· Lectura de ${post.readingTime}`}
                                </span>
                            </div>

                            <h1 className="text-4xl lg:text-6xl font-serif font-bold leading-tight mb-6">
                                {post.title}
                            </h1>

                            <p className="text-white/70 text-xl lg:text-2xl font-light leading-relaxed">
                                {post.excerpt}
                            </p>
                        </div>
                    </div>
                </section>

                {/* Featured Image */}
                {post.image && (
                    <section className="container mx-auto px-6 lg:px-40 -mt-16 relative z-20">
                        <div className="max-w-5xl mx-auto">
                            <div className="rounded-[2rem] overflow-hidden shadow-2xl border border-white/20">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                        </div>
                    </section>
                )}

                {/* Content Section */}
                <section className="container mx-auto px-6 lg:px-40 py-16 lg:py-24">
                    <div className="max-w-3xl mx-auto">
                        <article className="prose prose-lg lg:prose-xl max-w-none">
                            <div
                                className="text-navy/80 leading-relaxed space-y-6"
                                dangerouslySetInnerHTML={{
                                    __html: post.content.split('\n').map(line => {
                                        const trimmed = line.trim();
                                        if (trimmed.startsWith('## ')) {
                                            return `<h2 class="text-3xl font-serif font-bold text-navy mt-12 mb-6">${trimmed.substring(3)}</h2>`;
                                        } else if (trimmed.startsWith('### ')) {
                                            return `<h3 class="text-2xl font-serif font-bold text-navy mt-8 mb-4">${trimmed.substring(4)}</h3>`;
                                        } else if (trimmed.startsWith('- ')) {
                                            return `<li class="ml-6 mb-2 list-disc list-inside">${trimmed.substring(2)}</li>`;
                                        } else if (trimmed.match(/^\d+\. /)) {
                                            return `<li class="ml-6 mb-2 list-decimal list-inside">${trimmed.replace(/^\d+\. /, '')}</li>`;
                                        } else if (trimmed === ':::cta-whatsapp') {
                                            return `<div class="my-16 p-10 rounded-[2rem] bg-surface-peach/40 border border-surface-peach text-center space-y-6 relative overflow-hidden group">
                                                <div class="absolute -top-10 -right-10 size-32 bg-accent/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>`;
                                        } else if (trimmed === ':::cta-final') {
                                            return `<div class="mt-24 p-12 rounded-[2.5rem] bg-navy text-white text-center space-y-8 relative overflow-hidden">
                                                <div class="absolute -top-12 -right-12 size-48 bg-accent/20 rounded-full blur-[60px]"></div>
                                                <div class="absolute -bottom-10 -left-10 size-32 bg-white/5 rounded-full blur-[40px]"></div>
                                                <div class="relative z-10">`;
                                        } else if (trimmed === ':::') {
                                            return `</div></div>`;
                                        } else if (trimmed.startsWith('👉 ')) {
                                            const isFinal = post.content.includes(':::cta-final');
                                            return `<div class="pt-4">
                                                <a href="https://whatsapp.com/channel/shopeess" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center px-10 py-5 rounded-2xl font-black text-xl transition-all hover:scale-105 active:scale-95 ${isFinal ? 'bg-accent text-white shadow-3xl shadow-accent/40' : 'bg-navy text-white shadow-2xl'}">
                                                    ${trimmed}
                                                </a>
                                            </div>`;
                                        } else if (trimmed === '') {
                                            return '';
                                        } else if (trimmed.includes('**')) {
                                            return `<p class="mb-4">${trimmed.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-navy">$1</strong>')}</p>`;
                                        }
                                        return `<p class="mb-4">${trimmed}</p>`;
                                    }).join('')
                                }}
                            />
                        </article>

                        {/* Default Footer Sections (Only if not a custom pre-apertura post) */}
                        <div className="mt-16">
                            {/* Intermediate CTA */}
                            <IntermediateCTA />
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default BlogPost;
