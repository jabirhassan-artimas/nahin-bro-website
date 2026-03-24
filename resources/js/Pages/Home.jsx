import React, { useState, useEffect } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import ProductCard from '@/Components/ProductCard';
import { Head, Link, usePage, useForm } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronRight, ArrowRight, ShoppingBag, Star, Truck, ShieldCheck,
    ArrowLeft, Play, Zap, Award, MapPin, User, Heart, Leaf, Quote,
    Navigation, Sparkles, Gem, Gift, Mail
} from 'lucide-react';


function cn(...inputs) { return inputs.filter(Boolean).join(' '); }

export default function Home(props) {
    const { sliderBanners, promoBanners, featuredProducts, categories, services, testimonials, districts, stories, campaignItems } = props;
    const { settings } = usePage().props;
    const [currentStory, setCurrentStory] = useState(0);
    const { data: newsletterData, setData: setNewsletterData, post: postNewsletter, processing: newsletterProcessing, reset: resetNewsletter, errors: newsletterErrors } = useForm({
        email: ''
    });

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        postNewsletter(route('newsletter.subscribe'), {
            preserveScroll: true,
            onSuccess: () => resetNewsletter()
        });
    };

    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = (sliderBanners && sliderBanners.length > 0) ? sliderBanners : [
        {
            title: 'বাংলার ঐতিহ্য এখন আপনার হাতে',
            description: '৬৪ জেলার আসল পণ্য, সরাসরি আপনার দরজায়। আমাদের লোকজ সংস্কৃতির সেরা আয়োজন।',
            image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1600'
        }
    ];

    useEffect(() => {
        if (slides.length > 1) {
            const timer = setInterval(() => {
                setCurrentSlide((prev) => (prev + 1) % slides.length);
            }, 6000); // 6 seconds per slide
            return () => clearInterval(timer);
        }
    }, [slides.length]);

    return (
        <AppLayout title={settings.site_title}>
            <Head title={settings.site_description} />

            {/* 1. 🔝 HERO SECTION - Dynamic Auto Slider */}
            <section className="relative min-h-screen flex items-center overflow-hidden bg-dark">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 z-0"
                    >
                        <img
                            src={slides[currentSlide].image?.startsWith('http') ? (slides[currentSlide].image.includes('?') ? slides[currentSlide].image : `${slides[currentSlide].image}?auto=format&fit=crop&q=95&w=2560`) : (slides[currentSlide].image ? `/uploads/${slides[currentSlide].image}` : 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=95&w=2560')}
                            className="w-full h-full object-cover"
                            alt={slides[currentSlide].title}
                        />
                        {/* Subtle bottom gradient to ensure text readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent"></div>
                    </motion.div>
                </AnimatePresence>

                <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
                    <div className="max-w-4xl">
                        <motion.div
                            key={`content-${currentSlide}`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full mb-8 backdrop-blur-md">
                                <Sparkles size={16} />
                                <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">ঐতিহ্যবাহী লাক্সারি ব্র্যান্ড</span>
                            </div>
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] mb-6 tracking-tighter transition-all">
                                <span className="block">{slides[currentSlide].title.split(' ')[0]}</span>
                                <span className="text-primary block drop-shadow-2xl">{slides[currentSlide].title.split(' ').slice(1).join(' ')}</span>
                            </h1>
                            <p className="text-white/90 text-lg md:text-xl font-bold max-w-lg mb-10 leading-relaxed drop-shadow-md">
                                {slides[currentSlide].description}
                            </p>

                            <div className="flex flex-wrap gap-6 items-center">
                                <Link
                                    href={slides[currentSlide].button_url || route('shop')}
                                    className="bg-primary hover:bg-primary-light text-dark px-12 py-6 rounded-2xl font-black text-xl flex items-center gap-3 transition-all shadow-luxury hover:-translate-y-2 active:scale-95"
                                >
                                    <ShoppingBag size={24} /> {slides[currentSlide].button_text || 'এখনই কিনুন'}
                                </Link>

                                <div className="flex gap-3 ml-4">
                                    {slides.map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentSlide(i)}
                                            className={`w-3 h-3 rounded-full transition-all duration-500 ${currentSlide === i ? 'bg-primary w-12' : 'bg-white/30 hover:bg-white/50'}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
                {/* Royal Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-20 hover:opacity-100 transition-opacity">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] transform rotate-180 [writing-mode:vertical-lr]">নিচে দেখুন</span>
                    <div className="w-[1px] h-16 bg-gradient-to-t from-primary to-transparent"></div>
                </div>
            </section>

            {/* 2. 🗺️ SHOP BY DISTRICT - Minimal Grid */}
            <section className="py-24 bg-heritage-cream relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 text-center md:text-left">
                        <div className="max-w-xl">
                            <h2 className="text-3xl md:text-5xl font-black text-dark mb-4 tracking-tighter">
                                {settings.districts_title || 'জেলা ভিত্তিক পণ্য'}
                            </h2>
                            <p className="text-dark/40 font-bold text-sm md:text-base">{settings.districts_subtitle || 'বাংলাদেশের ঐতিহ্যে সমৃদ্ধ প্রত্যেকটি জেলার স্পেশাল পণ্য সংগ্রহ করুন আপনার পছন্দের তালিকা থেকে।'}</p>
                        </div>
                        <Link href={route('shop')} className="inline-flex items-center gap-3 text-dark font-black uppercase tracking-widest text-sm hover:translate-x-2 transition-transform group">
                            সকল জেলার তালিকা <ArrowRight size={20} className="group-hover:text-primary transition-colors" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {districts && districts.length > 0 ? districts.map((district, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative h-96 rounded-[3rem] overflow-hidden shadow-2xl"
                            >
                                <img
                                    src={district.image ? `/uploads/${district.image}` : 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format'}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    alt={district.name}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent"></div>
                                <div className="absolute inset-x-8 bottom-8">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-8 h-[2px] bg-primary"></div>
                                        <span className="text-primary text-[10px] font-black uppercase tracking-widest leading-none pt-1">{district.name}</span>
                                    </div>
                                    <h3 className="text-3xl font-black text-white mb-6 tracking-tighter leading-none">ঐতিহ্যের {district.name}</h3>
                                    <Link
                                        href={route('district.products', district.id)}
                                        className="h-14 px-8 bg-primary rounded-2xl flex items-center justify-center font-black text-dark text-sm hover:scale-105 active:scale-95 transition-all w-fit shadow-xl"
                                    >
                                        সংগ্রহ করুন
                                    </Link>
                                </div>
                            </motion.div>
                        )) : [
                            { name: 'রাজশাহী', p: 'রাজশাহী সিল্ক', img: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format' },
                            { name: 'কুমিল্লা', p: 'রসমলাই', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format' },
                            { name: 'খুলনা', p: 'সুন্দরবনের মধু', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format' }
                        ].map((district, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative h-96 rounded-[3rem] overflow-hidden shadow-2xl"
                            >
                                <img src={district.img} className="w-full h-full object-cover opacity-60 transition-transform duration-1000 group-hover:scale-110" alt={district.name} />
                                <div className="absolute inset-x-8 bottom-8">
                                    <h3 className="text-3xl font-black text-white mb-6">{district.p}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. 🛍️ FEATURED CATEGORIES - Minimal Cards */}
            <section className="py-24 bg-heritage-paper">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-primary text-xs font-black uppercase tracking-[0.5em] mb-4">সব বিভাগ</h2>
                        <h3 className="text-3xl md:text-5xl font-black text-dark tracking-tighter">
                            {settings.categories_title || 'পপুলার ক্যাটাগরি'}
                        </h3>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
                        {categories && categories.length > 0 ? categories.map((cat, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ scale: 1.05 }}
                                className="group flex flex-col items-center"
                            >
                                <Link href={route('category', cat.slug)} className="block w-full aspect-square relative rounded-[2.5rem] overflow-hidden border border-dark/5 group-hover:border-primary/40 transition-all duration-500 bg-heritage-paper">
                                    <img
                                        src={cat.image?.startsWith('http') ? cat.image : (cat.image ? `/uploads/${cat.image}` : 'https://images.unsplash.com/photo-1594489428504-5c0c480a15fd?auto=format')}
                                        className="w-full h-full object-cover group-hover:opacity-100 transition-all duration-700"
                                        alt={cat.name}
                                    />
                                </Link>
                                <h4 className="mt-6 font-black text-lg text-dark group-hover:text-primary transition-colors">{cat.name}</h4>
                                <span className="text-[10px] text-dark/30 font-black uppercase tracking-widest">{cat.products_count || 12}টি পণ্য</span>
                            </motion.div>
                        )) : [
                            { name: 'হস্তশিল্প' },
                            { name: 'পোশাক' },
                            { name: 'খাদ্য' },
                            { name: 'সাজসজ্জা' },
                            { name: 'গিফট' }
                        ].map((cat, i) => (
                            <motion.div key={i} whileHover={{ y: -5 }} className="group p-8 bg-heritage-paper rounded-[2.5rem] flex flex-col items-center text-center cursor-pointer border border-dark/5 shadow-minimal">
                                <div className="w-20 h-20 rounded-2xl bg-dark/5 flex items-center justify-center text-dark/30 group-hover:bg-dark group-hover:text-primary transition-all duration-500 mb-6 shadow-xl">
                                    <Sparkles size={32} />
                                </div>
                                <h4 className="font-black text-xl text-dark mb-2">{cat.name}</h4>
                                <span className="text-xs text-dark/20 font-black uppercase tracking-widest">এক্সপ্লোর করুন</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. 🔥 TRENDING PRODUCTS - Best Sellers */}
            <section className="py-16 bg-heritage-cream/50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
                        <div className="text-center md:text-left">
                            <h2 className="text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-2">সেরা পণ্যসমূহ</h2>
                            <h3 className="text-2xl md:text-4xl font-black text-dark tracking-tighter">
                                {settings.featured_products_title || 'বেস্ট সেলিং পণ্যসমূহ'}
                            </h3>
                        </div>
                        <Link href={route('shop')} className="px-7 py-3.5 bg-dark/95 text-primary rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 shadow-xl">
                            সব পণ্য ব্রাউজ করুন <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts && featuredProducts.length > 0 ? featuredProducts.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        )) : [1, 2, 3, 4].map((n) => (
                            <div key={n} className="h-96 glass-card animate-pulse rounded-[2rem]" />
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. 📜 MADE IN BANGLADESH STORY - Minimal Slider */}
            <section className="py-16 bg-heritage-cream relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <AnimatePresence mode="wait">
                        {stories && stories.length > 0 ? (
                            <motion.div
                                key={stories[currentStory].id}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.8, ease: "circOut" }}
                                className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
                            >
                                {/* Left Side: Large Visual */}
                                <div className="lg:w-5/12 w-full max-w-md mx-auto">
                                    <div className="rounded-[2rem] overflow-hidden aspect-square md:aspect-[4/5] p-3 relative bg-white shadow-luxury">
                                        <img
                                            src={stories[currentStory].image ? `/uploads/${stories[currentStory].image}` : "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80"}
                                            className="w-full h-full object-cover rounded-[1.5rem] transition-all duration-1000"
                                            alt={stories[currentStory].title}
                                        />
                                        <div className="absolute -bottom-6 -right-6 w-28 h-28 bg-dark rounded-full flex flex-col items-center justify-center p-4 text-primary text-center shadow-3xl border-4 border-heritage-paper">
                                            <span className="font-black leading-tight text-xs tracking-tighter uppercase font-sans">১০০% বাংলায় তৈরি</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Side: Content */}
                                <div className="lg:w-7/12">
                                    <div className="flex items-center gap-4 mb-6 overflow-x-auto pb-2 scrollbar-hide">
                                        {stories.map((s, idx) => (
                                            <button
                                                key={s.id}
                                                onClick={() => setCurrentStory(idx)}
                                                className={cn(
                                                    "h-1.5 transition-all duration-500 rounded-full",
                                                    currentStory === idx ? "w-12 bg-primary" : "w-3 bg-dark/20"
                                                )}
                                            />
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-6 h-[2px] bg-primary"></div>
                                        <span className="text-primary font-black uppercase tracking-[0.3em] block text-[10px]">
                                            {stories[currentStory].subtitle || 'বাংলাদেশে তৈরি'}
                                        </span>
                                    </div>
                                    <h2 className="text-3xl md:text-5xl font-black text-dark mb-6 tracking-tighter leading-tight">
                                        {stories[currentStory].title}
                                    </h2>
                                    <p className="text-dark/60 text-sm md:text-base font-bold mb-8 leading-relaxed max-w-lg">
                                        {stories[currentStory].description}
                                    </p>

                                    {stories[currentStory].points && (
                                        <ul className="space-y-4 mb-8">
                                            {(Array.isArray(stories[currentStory].points) ? stories[currentStory].points : (stories[currentStory].points ? JSON.parse(stories[currentStory].points) : [])).map((item, idx) => (
                                                <motion.li
                                                    key={idx}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.2 + (idx * 0.1) }}
                                                    className="flex items-center gap-3 text-dark font-bold text-sm"
                                                >
                                                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                        <ShieldCheck size={14} />
                                                    </div>
                                                    {item}
                                                </motion.li>
                                            ))}
                                        </ul>
                                    )}

                                    <div className="flex items-center gap-4">
                                        <Link href={stories[currentStory].button_url || route('page.show', 'about-us')} className="bg-primary/90 text-dark px-6 py-3 rounded-xl font-black text-sm flex items-center gap-2 inline-flex hover:bg-primary transition-colors">
                                            {stories[currentStory].button_text || 'আমাদের গল্প পড়ুন'} <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="text-center py-20 text-dark/20 font-black uppercase tracking-widest italic">
                                কারিগরদের গল্প লোড হচ্ছে...
                            </div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2"></div>
            </section>

            {/* 6. 🎉 SPECIAL COLLECTIONS - Seasonal Campaign */}
            <section className="py-24 bg-primary relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-dark/5 pointer-events-none" />
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
                        <div className="lg:w-1/3 text-center lg:text-left">
                            <h2 className="text-4xl md:text-6xl font-black text-dark mb-4 tracking-tighter leading-[0.95]">
                                {settings.festival_title || 'উৎসবের আয়োজন'}
                            </h2>
                            <p className="text-dark/60 text-lg font-bold mb-8 max-w-sm mx-auto lg:mx-0">
                                {settings.festival_description || 'আপনার পছন্দের পহেলা বৈশাখ স্পেশাল নকশী কাঁথা ও লাল সাদার কালেকশন এখন আমাদের স্টোরে।'}
                            </p>
                            <Link href={settings.festival_button_url || '/shop'} className="bg-dark text-primary px-12 py-5 rounded-2xl font-black text-lg shadow-xl hover:scale-105 active:scale-95 transition-all inline-block">
                                {settings.festival_button_text || 'কালেকশন দেখুন'}
                            </Link>
                        </div>
                        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                            {(props.campaignItems && props.campaignItems.length > 0) ? props.campaignItems.map((item) => (
                                <Link key={item.id} href={item.link || '#'} className="bg-heritage-paper/50 backdrop-blur-sm rounded-[2rem] p-6 border border-dark/5 group transition-all hover:shadow-2xl hover:-translate-y-2">
                                    <div className="aspect-[4/5] rounded-2xl mb-6 overflow-hidden bg-dark/5">
                                        <img src={item.image ? `/uploads/${item.image}` : 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format'} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.title} />
                                    </div>
                                    <h4 className="text-dark font-black text-xl mb-1 tracking-tight">{item.title}</h4>
                                    <span className="text-dark/40 font-black text-lg">{item.price}</span>
                                </Link>
                            )) : [1, 2, 3].map((n) => (
                                <div key={n} className="bg-heritage-paper/50 backdrop-blur-sm rounded-[2rem] p-6 border border-dark/5 group transition-all hover:shadow-2xl hover:-translate-y-2">
                                    <div className="aspect-[4/5] rounded-2xl mb-6 overflow-hidden bg-dark/5">
                                        <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Special Product" />
                                    </div>
                                    <h4 className="text-dark font-black text-xl mb-1 tracking-tight">নকশী জ্যাকেট</h4>
                                    <span className="text-dark/40 font-black text-lg">৳২,৫০০</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. ⭐ TESTIMONIALS - Trust Builder */}
            <section className="py-24 bg-heritage-cream relative overflow-hidden">
                <div className="absolute inset-0 bg-primary opacity-[0.03] pointer-events-none" />
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-primary text-xs font-black uppercase tracking-[0.5em] mb-4">গ্রাহকদের কথা</h2>
                        <h3 className="text-3xl md:text-5xl font-black text-dark tracking-tighter leading-none">
                            {settings.testimonials_title || 'আমাদের কাস্টমারদের মতামত'}
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {[
                            { name: 'আরিফ আহমেদ', text: 'ঐতিহ্যের বাহারের পণ্যের মান সত্যি অসাধারণ। বিশেষ করে তাদের নকশী কাঁথাগুলোর ফিনিশিং আমাকে মুগ্ধ করেছে।', role: 'সংগ্রাহক' },
                            { name: 'সাদিয়া ইসলাম', text: 'খুবই সুন্দর এবং প্রিমিয়াম প্যাকেজিং। গিফট দেওয়ার জন্য সেরা একটা জায়গা। ডেলিভারিও খুব দ্রুত পেয়েছি।', role: 'ডিজাইনার' },
                            { name: 'তানভীর রহমান', text: 'বাংলার ঐতিহ্যকে এত সুন্দরভাবে উপস্থাপন করার জন্য ধন্যবাদ। তাদের কাস্টমার সার্ভিসও খুব ভালো।', role: 'উদ্যোক্তা' }
                        ].map((testi, i) => (
                            <div key={i} className="bg-heritage-paper p-12 rounded-[3.5rem] border border-dark/5 shadow-minimal group hover:-translate-y-4 hover:shadow-luxury transition-all duration-700 relative">
                                <div className="absolute top-0 right-12 w-16 h-16 bg-primary text-dark flex items-center justify-center -translate-y-1/2 rounded-2xl shadow-xl">
                                    <Quote size={28} />
                                </div>
                                <div className="flex gap-1 mb-10">
                                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={18} className="fill-primary text-primary" />)}
                                </div>
                                <p className="text-dark/60 text-xl font-bold leading-[1.6] mb-12 italic">"{testi.text}"</p>
                                <div className="flex items-center gap-5 pt-8 border-t border-dark/5">
                                    <div className="w-16 h-16 rounded-[1.25rem] bg-dark text-primary flex items-center justify-center font-black text-2xl shadow-xl">
                                        {testi.name[0]}
                                    </div>
                                    <div>
                                        <h5 className="text-dark font-black text-xl tracking-tight">{testi.name}</h5>
                                        <span className="text-dark/30 text-[10px] font-black uppercase tracking-[0.2em]">{testi.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. 📦 WHY CHOOSE US - Quality Promise */}
            <section className="py-32 bg-heritage-paper border-y border-dark/5">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                        {[
                            { title: 'দ্রুত ডেলিভারি', sub: 'সারা দেশে দ্রুত সার্ভিস', icon: <Truck size={44} /> },
                            { title: 'অথেনটিক পণ্য', sub: '১০০% খাঁটি দেশীয় ঐতিহ্যের পণ্য', icon: <Award size={44} /> },
                            { title: 'নিরাপদ পেমেন্ট', sub: 'ক্যাশ অন ডেলিভারি এবং অনলাইন', icon: <ShieldCheck size={44} /> },
                            { title: 'ইজি রিটার্ন', sub: '৭ দিনের মধ্যে সহজ ফেরতের নিশ্চয়তা', icon: <Zap size={44} /> }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-28 h-28 rounded-[2.5rem] bg-dark/5 flex items-center justify-center text-dark/20 group-hover:text-primary group-hover:bg-dark group-hover:shadow-3xl transition-all duration-500 mb-10 border border-dark/5 shadow-minimal">
                                    {item.icon}
                                </div>
                                <h4 className="text-dark font-black text-2xl mb-4 tracking-tight">{item.title}</h4>
                                <p className="text-dark/40 font-bold leading-relaxed">{item.sub}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>



            {/* 9. 📩 NEWSLETTER - Captive Section */}
            <section className="py-20 bg-heritage-paper relative">
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="bg-primary rounded-[2rem] p-10 md:p-14 text-center mx-auto max-w-4xl shadow-xl border border-dark/5">
                        <div className="max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-black text-dark mb-6 tracking-tighter leading-tight drop-shadow-sm">
                                জয়েন করুন আমাদের <br /> ঐতিহ্যের যাত্রায়
                            </h2>
                            <p className="text-dark/70 text-sm md:text-base font-bold mb-10 tracking-wide">
                                নতুন কালেকশন এবং অফার সম্পর্কে সবার আগে জানতে সাবস্ক্রাইব করুন।
                            </p>
                            <form className="flex flex-col sm:flex-row gap-3 md:gap-4 max-w-lg mx-auto" onSubmit={handleNewsletterSubmit}>
                                <input
                                    type="email"
                                    required
                                    value={newsletterData.email}
                                    onChange={e => setNewsletterData('email', e.target.value)}
                                    placeholder="আপনার ইমেইল অ্যাড্রেস"
                                    className="flex-1 bg-white border border-dark/10 rounded-xl px-5 py-3.5 text-dark placeholder:text-dark/40 focus:outline-none focus:ring-2 focus:ring-dark/20 transition-all font-bold text-sm shadow-sm"
                                />
                                <button
                                    type="submit"
                                    disabled={newsletterProcessing}
                                    className="bg-dark text-primary px-8 py-3.5 rounded-xl font-black text-sm shadow-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 shrink-0"
                                >
                                    {newsletterProcessing ? 'লোড হচ্ছে...' : 'সাবস্ক্রাইব'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </AppLayout >
    );
}
