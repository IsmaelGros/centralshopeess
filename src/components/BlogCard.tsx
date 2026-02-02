import { Link } from 'react-router-dom';
import type { BlogPost } from '../data/blogPosts';

interface BlogCardProps {
    post: BlogPost;
    featured?: boolean;
}

const BlogCard = ({ post, featured = false }: BlogCardProps) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (featured) {
        return (
            <Link
                to={`/blog/${post.slug}`}
                className="group cursor-pointer relative block"
            >
                <div className="absolute inset-0 bg-accent/5 rounded-[2rem] blur-2xl transform translate-y-4 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                <div className="relative flex flex-col lg:flex-row items-stretch gap-0 rounded-[2rem] bg-white/60 dark:bg-white/5 border border-white/40 dark:border-white/8 overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-500">
                    <div className="w-full lg:w-1/2 overflow-hidden">
                        <div
                            className="w-full h-full min-h-[300px] bg-center bg-no-repeat bg-cover group-hover:scale-105 transition-transform duration-700"
                            style={{ backgroundImage: `url("${post.image}")` }}
                        ></div>
                    </div>
                    <div className="flex flex-1 flex-col justify-center gap-6 p-8 lg:p-12">
                        <div className="flex items-center gap-4">
                            <span className="px-4 py-1.5 bg-accent text-white text-[10px] font-black uppercase tracking-[0.15em] rounded-full">
                                Destacado
                            </span>
                            <span className="text-navy/40 dark:text-white/40 text-xs font-semibold tracking-wider uppercase">
                                {formatDate(post.date)}
                            </span>
                        </div>
                        <h2 className="text-navy dark:text-white text-3xl lg:text-4xl font-serif font-bold leading-[1.15] group-hover:text-accent transition-colors">
                            {post.title}
                        </h2>
                        <p className="text-navy/60 dark:text-white/60 text-lg font-light leading-relaxed line-clamp-3">
                            {post.excerpt}
                        </p>
                        <div className="flex items-center gap-3 text-navy dark:text-white font-bold text-sm mt-4 group/btn">
                            <span className="border-b-2 border-accent/30 group-hover/btn:border-accent transition-all pb-1">
                                Leer noticia completa
                            </span>
                            <span className="material-symbols-outlined text-accent group-hover/btn:translate-x-2 transition-transform">
                                arrow_forward
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        );
    }

    return (
        <article className="flex flex-col group cursor-pointer relative">
            <Link to={`/blog/${post.slug}`} className="w-full aspect-[16/10] rounded-[1.5rem] overflow-hidden border border-white/40 dark:border-white/8 shadow-premium group-hover:shadow-premium-hover transition-all duration-500 mb-6">
                <div
                    className="w-full h-full bg-center bg-cover bg-no-repeat group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url("${post.image}")` }}
                ></div>
            </Link>
            <div className="flex flex-col gap-3 px-2">
                <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase text-accent tracking-[0.2em]">
                        {post.category}
                    </span>
                    <span className="text-navy/40 dark:text-white/40 text-[10px] font-bold uppercase tracking-widest">
                        {formatDate(post.date)}
                    </span>
                </div>
                <Link to={`/blog/${post.slug}`}>
                    <h3 className="text-2xl font-serif font-bold text-navy dark:text-white group-hover:text-accent transition-colors leading-tight">
                        {post.title}
                    </h3>
                </Link>
                <p className="text-navy/50 dark:text-white/50 text-base leading-relaxed line-clamp-2 font-light">
                    {post.excerpt}
                </p>
                <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-navy dark:text-white text-sm font-bold mt-2 group/link"
                >
                    <span className="border-b border-transparent group-hover/link:border-accent transition-all">
                        Leer noticia
                    </span>
                    <span className="material-symbols-outlined text-[18px] text-accent group-hover/link:translate-x-1 transition-transform">
                        east
                    </span>
                </Link>
            </div>
        </article>
    );
};

export default BlogCard;
