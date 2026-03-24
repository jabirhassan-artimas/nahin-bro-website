import React from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, MapPin, Heart } from 'lucide-react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

export default function ProductCard({ product }) {
    const imageUrl = product.thumbnail
        ? (product.thumbnail.startsWith('http') ? product.thumbnail : `/uploads/${product.thumbnail.replace(/^\//, '')}`)
        : 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80';

    const discountPercentage = product.discount_price
        ? Math.round(((product.price - product.discount_price) / product.price) * 100)
        : 0;

    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="group bg-white/40 backdrop-blur-md border border-white/20 rounded-[1.5rem] overflow-hidden flex flex-col h-full relative shadow-minimal transition-all duration-500 hover:shadow-2xl hover:border-primary/40"
        >
            {/* Badges */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                {product.discount > 0 && (
                    <div className="bg-dark text-primary px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-xl">
                        -{product.discount}%
                    </div>
                )}
                {product.stock_qty <= 0 && (
                    <div className="bg-heritage-clay text-white px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-xl backdrop-blur-md">
                        স্টক নেই
                    </div>
                )}
            </div>

            {/* Favorite - Minimal Glass */}
            <button className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-dark/40 hover:text-accent-red hover:bg-white transition-all shadow-sm">
                <Heart size={14} />
            </button>

            {/* Image Container */}
            <Link href={route('product.details', product.slug)} className="block aspect-[1/1.1] overflow-hidden relative">
                <img
                    src={product.thumbnail ? (product.thumbnail.startsWith('http') ? product.thumbnail : `/uploads/${product.thumbnail}`) : "https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&q=80&w=800"}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <span className="text-white text-[10px] font-black uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform duration-500">পণ্যটি দেখুন</span>
                </div>
            </Link>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-1.5 px-0.5">
                    <span className="text-[8px] font-black text-primary uppercase tracking-[0.2em]">{product.category?.name || 'Heritage'}</span>
                    <div className="h-0.5 flex-1 bg-gradient-to-r from-primary/20 to-transparent"></div>
                    <div className="flex items-center gap-1 text-primary">
                        <Star size={9} className="fill-current" />
                        <span className="text-[9px] font-black text-dark/40 ml-1">4.9</span>
                    </div>
                </div>

                <Link href={route('product.details', product.slug)} className="block mb-3 px-0.5">
                    <h3 className="font-black text-dark text-sm md:text-base leading-tight group-hover:text-primary transition-colors line-clamp-2 min-h-[2.5rem] tracking-tight">
                        {product.name}
                    </h3>
                </Link>

                <div className="mt-auto flex items-end justify-between p-1">
                    <div className="flex flex-col">
                        {product.old_price && (
                            <span className="text-[9px] text-dark/20 font-black line-through leading-none mb-1">৳{parseFloat(product.old_price).toLocaleString()}</span>
                        )}
                        <span className="text-lg md:text-xl font-black text-dark tracking-tighter leading-none bg-clip-text">
                            ৳{parseFloat(product.price).toLocaleString()}
                        </span>
                    </div>

                    <button className="w-9 h-9 rounded-xl bg-dark text-primary flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all group/btn">
                        <ShoppingBag size={16} className="group-hover/btn:rotate-12 transition-transform" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
