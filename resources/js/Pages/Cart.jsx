import React, { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    Trash2,
    Minus,
    Plus,
    ShoppingBag,
    ArrowRight,
    ChevronLeft,
    Ticket,
    ShieldCheck,
    Truck
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export default function Cart({ cart, coupon }) {
    const cartItems = Object.entries(cart || {}).map(([id, item]) => ({ id, ...item }));

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const discount = coupon ? (coupon.discount_amount || (subtotal * coupon.discount_percentage / 100)) : 0;
    const shipping = subtotal > 5000 ? 0 : 100;
    const total = subtotal - discount + shipping;

    const updateQuantity = (id, quantity) => {
        if (quantity < 1) return;
        router.patch(route('cart.update'), { id, quantity }, { preserveScroll: true });
    };

    const removeItem = (id) => {
        router.delete(route('cart.remove'), { data: { id }, preserveScroll: true });
    };

    const { data, setData, post, processing, errors } = useForm({
        code: ''
    });

    const applyCoupon = (e) => {
        e.preventDefault();
        post(route('cart.coupon'), { preserveScroll: true });
    };

    const removeCoupon = () => {
        router.delete(route('cart.coupon.remove'), { preserveScroll: true });
    };

    return (
        <AppLayout>
            <Head title="Shopping Bag" />

            <div className="container mx-auto px-4 md:px-6 py-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <nav className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-dark/30 mb-6 px-1">
                            <Link href="/" className="hover:text-primary transition-colors">হোম</Link>
                            <ChevronLeft size={10} className="rotate-180 text-dark/10" />
                            <span className="text-dark">আপনার ঝুলি</span>
                        </nav>
                        <h1 className="text-4xl md:text-8xl font-black text-dark tracking-tighter leading-none">
                            আমার ঝুলি
                        </h1>
                    </div>
                    <p className="text-dark/40 font-black text-[10px] uppercase tracking-[0.2em] bg-heritage-paper px-8 py-4 rounded-2xl border border-dark/5 shadow-minimal">
                        {cartItems.length}টি পণ্য আপনার ঝুলিতে আছে
                    </p>
                </div>

                {cartItems.length > 0 ? (
                    <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12">
                        {/* Cart Items List */}
                        <div className="lg:col-span-8 space-y-6">
                            {cartItems.map((item) => (
                                <div key={item.id} className="bg-heritage-paper p-8 md:p-10 rounded-[3.5rem] border border-dark/5 shadow-minimal hover:shadow-2xl hover:shadow-dark/5 transition-all group overflow-hidden relative">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary opacity-[0.02] -translate-y-1/2 translate-x-1/2 blur-3xl rounded-full" />
                                    <div className="flex flex-col md:flex-row gap-10 items-center relative z-10">
                                        {/* Image */}
                                        <div className="w-32 h-32 md:w-44 md:h-44 bg-white rounded-[2rem] overflow-hidden shrink-0 shadow-xl">
                                            <img
                                                src={item.image ? (item.image.startsWith('http') ? item.image : `/uploads/${item.image.replace(/^\//, '')}`) : 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&q=80&w=800'}
                                                alt={item.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                        </div>

                                        {/* Details */}
                                        <div className="flex-1 text-center md:text-left">
                                            <h3 className="font-black text-2xl text-dark tracking-tighter mb-2 group-hover:text-primary transition-colors">
                                                {item.name}
                                            </h3>
                                            <p className="text-[10px] font-black text-dark/30 uppercase tracking-[0.2em] mb-6">একক মূল্য: ৳{parseFloat(item.price).toLocaleString()}</p>

                                            <div className="flex flex-col md:flex-row items-center gap-8">
                                                <div className="bg-dark/5 p-1.5 rounded-2xl flex items-center gap-1 border border-dark/5">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="w-10 h-10 flex items-center justify-center text-dark/40 hover:text-primary hover:bg-dark rounded-xl transition-all shadow-md"
                                                    >
                                                        <Minus size={16} />
                                                    </button>
                                                    <span className="w-12 text-center font-black text-dark">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="w-10 h-10 flex items-center justify-center text-dark/40 hover:text-primary hover:bg-dark rounded-xl transition-all shadow-md"
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-dark/20 hover:text-rose-600 transition-all"
                                                >
                                                    <Trash2 size={16} /> মুছে ফেলুন
                                                </button>
                                            </div>
                                        </div>

                                        {/* Total Price */}
                                        <div className="md:text-right shrink-0">
                                            <p className="text-3xl font-black text-dark tracking-tighter">৳{(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <div className="pt-8">
                                <Link href={route('shop')} className="inline-flex items-center gap-3 text-slate-800 hover:text-emerald-600 transition-all font-black text-xs uppercase tracking-widest group">
                                    <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> কেনাকাটা চালিয়ে যান
                                </Link>
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-4 space-y-8">
                            <div className="bg-heritage-paper rounded-[4rem] p-12 border border-dark/5 shadow-2xl shadow-dark/5 sticky top-32 overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary opacity-[0.05] -translate-y-1/2 translate-x-1/2 blur-2xl rounded-full" />
                                <h2 className="text-3xl font-black text-dark tracking-tighter mb-10 relative z-10">হিসাব সারসংক্ষেপ</h2>

                                <div className="space-y-6 mb-12 pb-10 border-b border-dark/5 relative z-10">
                                    <div className="flex justify-between items-center text-sm font-black text-dark/40 uppercase tracking-widest">
                                        <span>উপ-মোট</span>
                                        <span className="text-dark">৳{subtotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm font-black text-dark/40 uppercase tracking-widest">
                                        <div className="flex items-center gap-3">
                                            <span>অফার কোড</span>
                                            {coupon && (
                                                <span className="px-3 py-1 bg-dark text-primary rounded-lg text-[10px] uppercase font-black tracking-[0.2em] shadow-lg">
                                                    {coupon.code}
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-rose-500 font-black">-৳{discount.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm font-black text-dark/40 uppercase tracking-widest">
                                        <span>ডেলিভারি চার্জ</span>
                                        <span className="text-dark">{shipping === 0 ? 'ফ্রি' : `৳${shipping}`}</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-6">
                                        <span className="text-xl font-black text-dark tracking-tighter">সর্বমোট মূল্য</span>
                                        <span className="text-4xl font-black text-dark tracking-tighter drop-shadow-sm">৳{total.toLocaleString()}</span>
                                    </div>
                                </div>

                                {/* Coupon */}
                                <div className="mb-12 relative z-10">
                                    <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-dark/30 mb-6 px-1">কুপন কোড (যদি থাকে)</h4>
                                    {coupon ? (
                                        <div className="flex items-center justify-between bg-dark/5 p-5 rounded-[1.5rem] border border-dark/5 shadow-minimal">
                                            <div className="flex items-center gap-3">
                                                <Ticket className="text-primary" size={20} />
                                                <span className="text-xs font-black text-dark">{coupon.code} কুপন যুক্ত হয়েছে</span>
                                            </div>
                                            <button onClick={removeCoupon} className="text-dark/20 hover:text-rose-500 transition-colors">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    ) : (
                                        <form onSubmit={applyCoupon} className="relative">
                                            <input
                                                type="text"
                                                placeholder="কুপন কোড লিখুন..."
                                                value={data.code}
                                                onChange={(e) => setData('code', e.target.value)}
                                                className="w-full bg-dark/5 border border-dark/5 rounded-[1.5rem] px-8 py-5 text-sm font-black focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-dark/20"
                                            />
                                            <button
                                                disabled={processing}
                                                className="absolute right-2 top-2 bottom-2 bg-dark text-primary px-8 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                                            >
                                                অ্যাপ্লাই
                                            </button>
                                        </form>
                                    )}
                                    {errors.code && <p className="text-rose-500 text-[10px] font-black mt-3 px-1">{errors.code}</p>}
                                </div>

                                <Link
                                    href={route('checkout')}
                                    className="relative z-10 w-full bg-dark text-primary py-6 rounded-[1.5rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 group"
                                >
                                    চেকআউট-এ যান <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                                </Link>

                                <div className="mt-10 flex flex-col gap-5 relative z-10">
                                    <div className="flex items-center gap-4 text-dark/30">
                                        <ShieldCheck size={18} className="text-primary/60" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">নিরাপদ পেমেন্ট সার্ভিস</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-dark/30">
                                        <Truck size={18} className="text-primary/60" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">নিরাপদ ও দ্রুত ডেলিভারি</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="bg-heritage-paper rounded-[5rem] p-24 py-40 border border-dark/5 shadow-minimal flex flex-col items-center text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-primary opacity-[0.02] -translate-x-1/2 -translate-y-1/2 blur-3xl rounded-full" />
                        <div className="w-32 h-32 bg-dark/5 rounded-[2.5rem] flex items-center justify-center text-dark/10 mb-10 shadow-minimal">
                            <ShoppingBag size={56} />
                        </div>
                        <h2 className="text-4xl font-black text-dark mb-6 tracking-tighter">আপনার ঝুলি একদম খালি</h2>
                        <p className="text-dark/40 font-bold max-w-sm mb-16 text-xl leading-relaxed">এখনো আপনার ঝুলি তে কোনো ঐতিহ্যবাহী পণ্য যুক্ত করেননি। কেনাকাটা শুরু করতে নিচের বাটনে ক্লিক করুন।</p>
                        <Link
                            href={route('shop')}
                            className="bg-dark text-primary px-16 py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-4 group"
                        >
                            <ChevronLeft size={22} className="group-hover:-translate-x-1 transition-transform" /> কেনাকাটা শুরু করুন
                        </Link>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
