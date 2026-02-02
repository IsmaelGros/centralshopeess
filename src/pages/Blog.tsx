import { useState, useEffect } from 'react';
import { getFeaturedPost, getBlogPostsByCategory } from '../data/blogPosts';
import BlogCard from '../components/BlogCard';
import Button from '../components/Button';
import { useDemoModal } from '../context/DemoModalContext';

const Blog = () => {
    const { openDemoModal } = useDemoModal();
    const [activeCategory, setActiveCategory] = useState('Todos');
    const [searchQuery, setSearchQuery] = useState('');
    const featuredPost = getFeaturedPost();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const categories = ['Todos', 'Preapertura', 'Mejora', 'Actualización', 'Evento', 'Avance'];

    const filteredPosts = getBlogPostsByCategory(activeCategory).filter(post =>
        !post.featured && (
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
        )
    );

    return (
        <>
            {/* SEO Meta Tags */}
            <title>Blog | Shopeess</title>
            <meta name="description" content="Noticias, avances y mejoras del proyecto Shopeess." />
            <meta property="og:title" content="Blog de Shopeess" />
            <meta property="og:description" content="Últimas noticias, avances y comunicaciones del proyecto." />
            <meta property="og:type" content="website" />

            <div className="min-h-screen bg-background relative overflow-hidden">
                {/* Background decorations */}
                <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
                <div className="fixed bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-navy/5 dark:bg-accent/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

                <div className="relative z-10">
                    <main className="flex-1">
                        <div className="px-6 lg:px-40 pt-44 pb-16">
                            <div className="max-w-[1200px] mx-auto">
                                {/* Header */}
                                <div className="flex flex-col gap-4 mb-16 text-center lg:text-left">
                                    <span className="text-accent font-bold tracking-[0.2em] uppercase text-xs">
                                        Shopeess Insights
                                    </span>
                                    <h1 className="text-navy dark:text-white text-5xl lg:text-6xl font-serif font-bold leading-tight tracking-tight">
                                        Noticias y Actualidad
                                    </h1>
                                    <p className="text-navy/50 dark:text-white/50 text-xl max-w-2xl font-light">
                                        Manténgase al día con los avances técnicos, mejoras de producto y novedades estratégicas del ecosistema Shopeess.
                                    </p>
                                </div>

                                {/* Category Filter */}
                                <div className="mb-14 overflow-x-auto no-scrollbar">
                                    <div className="flex items-center gap-2 p-1 bg-navy/5 dark:bg-white/5 rounded-full w-fit mx-auto lg:mx-0">
                                        {categories.map((category) => (
                                            <button
                                                key={category}
                                                onClick={() => setActiveCategory(category)}
                                                className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all ${activeCategory === category
                                                    ? 'bg-white dark:bg-accent text-navy dark:text-white shadow-sm'
                                                    : 'text-navy/60 dark:text-white/60 hover:text-navy dark:hover:text-white'
                                                    }`}
                                            >
                                                {category}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-col lg:flex-row gap-16">
                                    {/* Main Content */}
                                    <div className="flex-1 flex flex-col gap-16">
                                        {/* Featured Post */}
                                        {featuredPost && activeCategory === 'Todos' && !searchQuery && (
                                            <BlogCard post={featuredPost} featured={true} />
                                        )}

                                        {/* Search Bar */}
                                        <div className="lg:hidden">
                                            <label className="flex flex-col w-full">
                                                <div className="flex w-full flex-1 items-stretch rounded-full h-12 overflow-hidden border border-navy/10 dark:border-white/10 bg-white/50 dark:bg-white/5 px-4">
                                                    <div className="text-navy/40 dark:text-white/40 flex items-center justify-center">
                                                        <span className="material-symbols-outlined text-[20px]">search</span>
                                                    </div>
                                                    <input
                                                        className="form-input border-none bg-transparent focus:ring-0 text-navy dark:text-white placeholder:text-navy/30 dark:placeholder:text-white/30 text-sm w-full"
                                                        placeholder="Buscar noticias..."
                                                        value={searchQuery}
                                                        onChange={(e) => setSearchQuery(e.target.value)}
                                                    />
                                                </div>
                                            </label>
                                        </div>

                                        {/* Blog Grid */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            {filteredPosts.length > 0 ? (
                                                filteredPosts.map((post) => (
                                                    <BlogCard key={post.slug} post={post} />
                                                ))
                                            ) : (
                                                <div className="col-span-2 text-center py-16">
                                                    <div className="size-16 bg-navy/5 rounded-full flex items-center justify-center mx-auto mb-4">
                                                        <span className="material-symbols-outlined text-navy/30 text-3xl">search_off</span>
                                                    </div>
                                                    <p className="text-navy/50 text-lg">No se encontraron publicaciones</p>
                                                </div>
                                            )}
                                        </div>

                                        {/* Pagination (placeholder for future) */}
                                        {filteredPosts.length > 0 && (
                                            <div className="flex justify-center items-center gap-3 py-12 border-t border-navy/5 dark:border-white/5">
                                                <button className="size-11 flex items-center justify-center rounded-full border border-navy/10 dark:border-white/10 text-navy/60 dark:text-white/60 hover:bg-accent hover:text-white hover:border-accent transition-all">
                                                    <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                                                </button>
                                                <button className="size-11 flex items-center justify-center rounded-full bg-navy dark:bg-accent text-white font-bold shadow-lg">
                                                    1
                                                </button>
                                                <button className="size-11 flex items-center justify-center rounded-full border border-navy/10 dark:border-white/10 text-navy/60 dark:text-white/60 hover:bg-white/50 dark:hover:bg-white/10 hover:text-navy dark:hover:text-white transition-all">
                                                    2
                                                </button>
                                                <button className="size-11 flex items-center justify-center rounded-full border border-navy/10 dark:border-white/10 text-navy/60 dark:text-white/60 hover:bg-white/50 dark:hover:bg-white/10 hover:text-navy dark:hover:text-white transition-all">
                                                    3
                                                </button>
                                                <span className="text-navy/20 dark:text-white/20 px-2 font-black">•••</span>
                                                <button className="size-11 flex items-center justify-center rounded-full border border-navy/10 dark:border-white/10 text-navy/60 dark:text-white/60 hover:bg-accent hover:text-white hover:border-accent transition-all">
                                                    <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {/* Sidebar */}
                                    <aside className="w-full lg:w-80 flex flex-col gap-10">
                                        {/* Search (desktop only) */}
                                        <div className="hidden lg:block sticky top-28">
                                            <label className="flex flex-col w-full mb-10">
                                                <div className="flex w-full flex-1 items-stretch rounded-full h-12 overflow-hidden border border-navy/10 dark:border-white/10 bg-white/50 dark:bg-white/5 px-4">
                                                    <div className="text-navy/40 dark:text-white/40 flex items-center justify-center">
                                                        <span className="material-symbols-outlined text-[20px]">search</span>
                                                    </div>
                                                    <input
                                                        className="form-input border-none bg-transparent focus:ring-0 text-navy dark:text-white placeholder:text-navy/30 dark:placeholder:text-white/30 text-sm w-full"
                                                        placeholder="Buscar noticias..."
                                                        value={searchQuery}
                                                        onChange={(e) => setSearchQuery(e.target.value)}
                                                    />
                                                </div>
                                            </label>

                                            {/* CTA Card */}
                                            <div className="p-10 rounded-[2rem] bg-navy text-white shadow-2xl flex flex-col gap-8 overflow-hidden relative mb-10">
                                                <div className="absolute -top-12 -right-12 size-48 bg-accent/20 rounded-full blur-[60px]"></div>
                                                <div className="absolute -bottom-10 -left-10 size-32 bg-white/5 rounded-full blur-[40px]"></div>
                                                <div className="relative z-10 flex flex-col gap-6">
                                                    <div className="size-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-accent border border-white/10">
                                                        <span className="material-symbols-outlined text-3xl">rocket_launch</span>
                                                    </div>
                                                    <h4 className="text-3xl font-serif font-bold leading-tight">
                                                        Escale su visión hoy
                                                    </h4>
                                                    <p className="text-white/60 text-base leading-relaxed font-light">
                                                        Descubra por qué los líderes del mercado confían en Shopeess para gestionar su crecimiento omnicanal.
                                                    </p>
                                                    <Button
                                                        onClick={openDemoModal}
                                                        variant="accent"
                                                        size="lg"
                                                        className="w-full uppercase tracking-widest text-xs"
                                                    >
                                                        Solicitar Demo
                                                    </Button>
                                                    <div className="flex items-center gap-2 justify-center">
                                                        <div className="flex -space-x-2">
                                                            <div className="size-6 rounded-full bg-white/20 border border-navy"></div>
                                                            <div className="size-6 rounded-full bg-white/30 border border-navy"></div>
                                                            <div className="size-6 rounded-full bg-white/40 border border-navy"></div>
                                                        </div>
                                                        <span className="text-white/40 text-[10px] font-bold uppercase tracking-wider">
                                                            Únase a +40 empresas
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Newsletter Card */}
                                            <div className="p-10 rounded-[2rem] bg-white/40 dark:bg-white/5 border border-white/40 dark:border-white/8 flex flex-col gap-6">
                                                <div className="flex flex-col gap-2">
                                                    <h4 className="text-xl font-serif font-bold text-navy dark:text-white leading-tight">
                                                        Boletín Premium
                                                    </h4>
                                                    <p className="text-navy/50 dark:text-white/50 text-sm font-light">
                                                        Reciba análisis de mercado y actualizaciones exclusivas cada martes.
                                                    </p>
                                                </div>
                                                <div className="flex flex-col gap-4">
                                                    <input
                                                        className="w-full px-5 py-4 rounded-xl bg-white/50 dark:bg-navy border-navy/5 dark:border-white/5 focus:ring-accent focus:border-accent text-sm shadow-inner"
                                                        placeholder="Email corporativo"
                                                        type="email"
                                                    />
                                                    <button className="w-full bg-navy/5 dark:bg-white/10 text-navy dark:text-white hover:bg-accent hover:text-white font-bold py-3 rounded-xl text-xs uppercase tracking-widest transition-all">
                                                        Suscribirse
                                                    </button>
                                                </div>
                                                <p className="text-navy/30 dark:text-white/30 text-[10px] text-center italic">
                                                    Respetamos su privacidad al 100%.
                                                </p>
                                            </div>
                                        </div>
                                    </aside>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
};

export default Blog;
