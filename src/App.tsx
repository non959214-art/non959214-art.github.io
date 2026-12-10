import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
const logo = '/photos/logo.webp';
const mapImg = '/photos/map-minya.jpg';
const phHero = '/photos/hero-living-room.jpg';
import { categories, categoryCoverForDay, homeRowsForDay, mapDirectionsUrl, orderedCategories, products, store, storeDayNumber, type Category, type Product } from './data';
import { CartProvider, useCart } from './cart';

/* ---------- icons ---------- */

const svg = (children: React.ReactNode, size = 22) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const IconHome = ({ size }: { size?: number }) => svg(<><path d="M3.5 10.5 12 3.5l8.5 7V20a1 1 0 0 1-1 1h-4.7v-6.2H9.2V21H4.5a1 1 0 0 1-1-1z" /></>, size);
const IconGrid = ({ size }: { size?: number }) => svg(<><rect x="3.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.6" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.6" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.6" /></>, size);
const IconCart = ({ size }: { size?: number }) => svg(<><path d="M3 4h2.2l2.3 10.4a1.8 1.8 0 0 0 1.8 1.4h7.6a1.8 1.8 0 0 0 1.8-1.4L20.5 8H6.2" /><circle cx="9.5" cy="19.5" r="1.3" /><circle cx="17" cy="19.5" r="1.3" /></>, size);
const IconSearch = ({ size }: { size?: number }) => svg(<><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></>, size);
const IconHeart = ({ size }: { size?: number }) => svg(<path d="M12 20.2s-7.2-4.6-7.2-9.6A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.2 3.2c0 5-7.2 9.6-7.2 9.6z" />, size);
const IconMenu = ({ size }: { size?: number }) => svg(<><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>, size);
const IconClose = ({ size }: { size?: number }) => svg(<><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>, size);
const IconPin = ({ size }: { size?: number }) => svg(<><path d="M12 21s6.5-5.4 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.6 12 21 12 21z" /><circle cx="12" cy="10.5" r="2.3" /></>, size);
const IconClock = ({ size }: { size?: number }) => svg(<><circle cx="12" cy="12" r="8" /><path d="M12 8v4.2l2.6 1.6" /></>, size);
const IconBolt = ({ size }: { size?: number }) => svg(<path d="M13.5 3 5.5 13.2h5l-1 7.8 8-10.2h-5z" />, size);
const IconBag = ({ size }: { size?: number }) => svg(<><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6.2a3 3 0 0 1 6 0V8" /></>, size);
const IconGame = ({ size }: { size?: number }) => svg(<><path d="M7 8.5h10a4.5 4.5 0 0 1 4.4 5.4l-.6 3a3 3 0 0 1-5.2 1.4l-1-1.1a2 2 0 0 0-3 0l-1 1.1a3 3 0 0 1-5.2-1.4l-.6-3A4.5 4.5 0 0 1 7 8.5z" /><path d="M9 12v2.4M7.8 13.2h2.4" /><circle cx="15.6" cy="12.6" r="0.9" /><circle cx="17.6" cy="14.4" r="0.9" /></>, size);
const IconDownload = ({ size }: { size?: number }) => svg(<><path d="M12 4v10.4" /><path d="m8.2 10.8 3.8 3.8 3.8-3.8" /><path d="M5.5 19.5h13" /></>, size);

const IconFacebook = ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.2-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2H7.5v3h2.7V21z" /></svg>
);

const IconWhatsApp = ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2.5a9.4 9.4 0 0 0-8.1 14.14L2.5 21.5l4.98-1.4A9.4 9.4 0 1 0 12.04 2.5m0 1.7a7.7 7.7 0 1 1-3.94 14.32l-.32-.19-2.94.83.84-2.86-.2-.33A7.7 7.7 0 0 1 12.04 4.2m-3.5 3.5c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.68 2.68 4.14 3.66 2.04.82 2.46.66 2.9.62.44-.04 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.42-1.34-1.66-.14-.24-.02-.38.1-.5.12-.12.26-.3.38-.46.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.18-.44-.36-.44-.5-.44z" /></svg>
);

/* ---------- shell ---------- */

function TopBar({ onMenu }: { onMenu: () => void }) {
    const { count } = useCart();
    return (
        <header className="store-top">
            <Link className="store-brand" to="/" aria-label={store.name}>
                <span className="store-brand-name">{store.name}</span>
                <img className="store-logo" src={logo} alt="" aria-hidden="true" />
            </Link>
            <div className="store-top-actions">
                <Link className="store-iconbtn store-cartbtn" to="/cart" aria-label={count > 0 ? `السلة، ${count} قطعة` : 'السلة'}>
                    <IconCart size={23} />
                    {count > 0 && <span className="store-cart-count">{count}</span>}
                </Link>
                <button type="button" className="store-iconbtn" onClick={onMenu} aria-label="تصفّح">
                    <IconMenu size={24} />
                </button>
            </div>
        </header>
    );
}

function MenuDrawer({ onClose }: { onClose: () => void }) {
    return (
        <div className="store-drawer-wrap">
            <div className="store-scrim" onClick={onClose} aria-hidden="true" />
            <nav className="store-drawer" aria-label="القائمة">
                <div className="store-drawer-head">
                    <span>تصفّح</span>
                    <button type="button" className="store-iconbtn" onClick={onClose} aria-label="إغلاق"><IconClose size={22} /></button>
                </div>
                <Link className="store-drawer-link" to="/" onClick={onClose}>الرئيسية</Link>
                <Link className="store-drawer-link" to="/categories" onClick={onClose}>الفئات</Link>
                <div className="store-drawer-cats">
                    {orderedCategories.map((cat) => (
                        <Link key={cat.id} className="store-drawer-catlink" to={`/category/${cat.id}`} onClick={onClose}>{cat.name}</Link>
                    ))}
                </div>
                <Link className="store-drawer-link" to="/search" onClick={onClose}>الأكثر مبيعاً</Link>
                <Link className="store-drawer-link" to="/search" onClick={onClose}>العروض</Link>
                <Link className="store-drawer-link" to="/game" onClick={onClose}>العب معانا</Link>
                <a className="store-drawer-link" href="/lookup/">بحث بالكود</a>
                <Link className="store-drawer-link" to="/about" onClick={onClose}>عن المتجر</Link>
                <Link className="store-drawer-link" to="/contact" onClick={onClose}>تواصل معنا</Link>
            </nav>
        </div>
    );
}

function TabBar() {
    const { count } = useCart();
    return (
        <nav className="store-tabbar" aria-label="التنقل">
            <NavLink to="/" end className="store-tab"><IconHome size={21} /><span>الرئيسية</span></NavLink>
            <NavLink to="/categories" className="store-tab"><IconGrid size={21} /><span>الفئات</span></NavLink>
            <NavLink to="/cart" className="store-tab">
                <span className="store-tab-icon">
                    <IconCart size={21} />
                    {count > 0 && <span className="store-cart-count store-cart-count-tab">{count}</span>}
                </span>
                <span>السلة</span>
            </NavLink>
            <NavLink to="/search" className="store-tab"><IconSearch size={21} /><span>بحث</span></NavLink>
        </nav>
    );
}

function CtaBand() {
    return (
        <section className="store-cta">
            <p className="store-cta-line">لو نفسك في اي تصميم ارسل الصوره وهننفذها بكل تفاصيلها</p>
            <a className="store-cta-btn" href={store.whatsappLink} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp size={19} /> واتساب
            </a>
        </section>
    );
}

function SiteFooter() {
    return (
        <footer className="store-foot">
            <img className="store-foot-logo" src={logo} alt={store.name} />
            <p className="store-foot-tag">{store.tagline}</p>
            <a className="store-foot-fb" href={store.facebook} target="_blank" rel="noreferrer" aria-label="فيسبوك"><IconFacebook /></a>
            <div className="store-foot-cols">
                <div>
                    <h2 className="store-foot-h">تسوّق</h2>
                    <Link className="store-foot-link" to="/categories">جميع الفئات</Link>
                </div>
                <div>
                    <h2 className="store-foot-h">تواصل معنا</h2>
                    <p className="store-foot-addr">{store.address}</p>
                    <Link className="store-foot-link" to="/contact">صفحة التواصل والموقع</Link>
                </div>
            </div>
            <p className="store-foot-copy">{store.copyright}</p>
        </footer>
    );
}

function Shell({ children, tabbar = true }: { children: React.ReactNode; tabbar?: boolean }) {
    const [menu, setMenu] = useState(false);
    return (
        <div className="store-page">
            <TopBar onMenu={() => setMenu(true)} />
            {menu && <MenuDrawer onClose={() => setMenu(false)} />}
            <main>{children}</main>
            <CtaBand />
            <SiteFooter />
            {tabbar && <TabBar />}
        </div>
    );
}

/* ---------- shared pieces ---------- */

function CategoryCard({ cat }: { cat: Category }) {
    return (
        <Link to={`/category/${cat.id}`} className="store-catrow">
            <img className="store-catrow-img" src={cat.image} alt="" />
            <span className="store-catrow-txt">
                <span className="store-catrow-name">{cat.name}</span>
                <span className="store-catrow-count">{`${products.filter((p) => p.categoryId === cat.id).length} منتج`}</span>
            </span>
            <span className="store-catrow-go">دخول</span>
        </Link>
    );
}

// مربع القسم زي الصورة اللي بعتتها: صورة كبيرة، واللوجو شفاف عليها، والاسم وتحته خط وفوقه سهم.
function CategoryTile({ cat, image, empty = false }: { cat: Category; image: string; empty?: boolean }) {
    return (
        <Link to={`/category/${cat.id}`} className="store-cattile">
            <span className={`store-cattile-media${empty ? ' store-cattile-media-empty' : ''}`}>
                {empty
                    ? <span className="store-cattile-soon">موديلات قريباً</span>
                    : <img src={image} alt={cat.name} loading="lazy" decoding="async" />}
                <img className="store-cattile-logo" src={logo} alt="" aria-hidden="true" />
            </span>
            <span className="store-cattile-foot">
                <span className="store-cattile-name">{cat.name}</span>
                <span className="store-cattile-arrow" aria-hidden="true">←</span>
            </span>
        </Link>
    );
}

function PhotoGrid({ items, title }: { items: { src: string; href: string; label: string }[]; title: string }) {
    if (items.length === 0) return null;
    return (
        <section className="store-gallery-sec">
            <h2 className="store-gallery-title">{title}</h2>
            <div className="store-gallery">
                {items.map((it) => (
                    <Link key={it.href} to={it.href} className="store-gallery-item">
                        <img src={it.src} alt={it.label} loading="lazy" decoding="async" />
                        <span className="store-gallery-cap">{it.label}</span>
                    </Link>
                ))}
            </div>
        </section>
    );
}

function ProductCard({ product, action = 'اختر الخيارات', badgeSlot = false }: { product: Product; action?: string; badgeSlot?: boolean }) {
    const [saved, setSaved] = useState(false);
    const [added, setAdded] = useState(false);
    // الموديلات اللي ليها فيديو: المعاينة بتشتغل بس لما الكارت يبان في الشاشة،
    // وبنتحمّل وقتها بس (preload=none) عشان الجريد ما يتقلش.
    const mediaRef = useRef<HTMLDivElement | null>(null);
    const [previewOn, setPreviewOn] = useState(false);
    const navigate = useNavigate();
    const { add } = useCart();
    useEffect(() => {
        const el = mediaRef.current;
        if (!el || !product.preview) return;
        if (typeof IntersectionObserver === 'undefined') return;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const io = new IntersectionObserver(
            (entries) => setPreviewOn(entries.some((e) => e.isIntersecting)),
            { threshold: 0.6 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, [product.preview]);
    const addToCart = () => {
        add(product.id);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1400);
    };
    // أي دوسة على الكارت (الصورة أو الاسم أو السعر أو أي حتة فاضية) بتفتح صفحة الموديل،
    // ما عدا الأزرار اللي جوّاه (القلب والواتساب).
    const openCard = (e: React.MouseEvent<HTMLElement>) => {
        const el = e.target as HTMLElement;
        if (el.closest('a, button')) return;
        navigate(`/product/${product.id}`);
    };
    return (
        <article className="store-card" onClick={openCard}>
            <div className="store-card-media" ref={mediaRef}>
                <Link to={`/product/${product.id}`} aria-label={product.name}>
                    <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
                    {product.preview && previewOn ? (
                        <video
                            className="store-card-video"
                            src={product.preview}
                            poster={product.image}
                            muted
                            loop
                            playsInline
                            autoPlay
                            preload="none"
                            aria-hidden="true"
                            tabIndex={-1}
                        />
                    ) : null}
                </Link>
                {product.badge && <span className="store-badge store-badge-new">{product.badge}</span>}
                {badgeSlot && <span className="store-badge store-badge-offer" />}
                <button type="button" className="store-heart" aria-pressed={saved} aria-label="إضافة للمفضلة" onClick={() => setSaved((v) => !v)}>
                    <IconHeart size={18} />
                </button>
            </div>
            <div className="store-card-body">
                <h3 className="store-card-name"><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
                {product.priceLabel && <p className="store-card-price store-card-price-range">{product.priceLabel}</p>}
                {product.priceNote && <p className="store-price-note">{product.priceNote}</p>}
                <Link to={`/product/${product.id}`} className="store-btn store-btn-gold">{action}</Link>
                <div className="store-card-actions">
                    <button type="button" className={`store-btn store-btn-add${added ? ' is-added' : ''}`} onClick={addToCart}>
                        <IconBag size={15} /> {added ? 'اتضافت ✓' : 'أضف للسلة'}
                    </button>
                    <a className="store-wa store-wa-card" href={store.whatsappLink} target="_blank" rel="noopener noreferrer">
                        <IconWhatsApp size={16} /> واتساب
                    </a>
                </div>
            </div>
        </article>
    );
}

/* ---------- home ---------- */

function Home() {
    // كل صفوف اليوم بتتحسب مرة واحدة، وبعضها ما بيتكررش فيها موديل.
    const rows = useMemo(() => homeRowsForDay(storeDayNumber()), []);
    const featuredToday = rows.featured;
    const offerToday = rows.offer;
    const bestToday = rows.best;
    return (
        <Shell>
            <section className="store-lamp-sec">
                <Link to="/game" className="store-lamp" aria-label="العب معانا">
                    <span className="store-lamp-cord" aria-hidden="true" />
                    <span className="store-lamp-bulb"><span className="store-lamp-txt">العب</span></span>
                </Link>
            </section>
            <section className="store-hero">
                <img className="store-hero-img" src={phHero} alt="" aria-hidden="true" />
                <div className="store-hero-veil" />
                <div className="store-hero-top">
                    <p className="store-hero-trust">
                        <span>أكثر من ٢٥ عاماً من الخبرة · تأسست عام 2000</span>
                        <span className="store-hero-trust-dot" aria-hidden="true">·</span>
                        <span>أعلى جودة وأفضل سعر</span>
                    </p>
                    <p className="store-hero-line">دقة التفاصيل تعكس مهارة أيدٍ محترفة، لنقدم جودة تُرى وتدوم.</p>
                </div>
                <div className="store-hero-copy">
                    <p className="store-eyebrow">أثاث وديكور</p>
                    <h1 className="store-hero-title">بيت هادئ يبدأ بقطعة واحدة</h1>
                    <p className="store-hero-sub">خشب وكتان وألوان ترابية، قطع نختارها لتعيش معك سنوات.</p>
                    <div className="store-hero-actions">
                        <Link to="/categories" className="store-hero-link">تسوق حسب الغرفة <span aria-hidden="true">←</span></Link>
                    </div>
                </div>
            </section>
            <section className="store-sec store-codeband-sec">
                <a className="store-codeband" href="/lookup/">
                    <span className="store-codeband-icon" aria-hidden="true"><IconSearch size={20} /></span>
                    <span className="store-codeband-txt">
                        <span className="store-codeband-title">بحث بالكود</span>
                        <span className="store-codeband-sub">عندك كود موديل؟ اكتبه وتظهر صورته وقسمه على طول</span>
                    </span>
                    <span className="store-codeband-go" aria-hidden="true">←</span>
                </a>
            </section>

            <section className="store-sec">
                <div className="store-sec-head">
                    <div>
                        <p className="store-eyebrow">تصنيفات مختارة</p>
                        <p className="store-sec-sub">اختر من بين مجموعة متنوعة من الفئات</p>
                    </div>
                </div>
                <div className="store-sec-tools">
                    <Link className="store-all" to="/categories">عرض الكل ←</Link>
                </div>
                <div className="store-cattiles">
                    {orderedCategories.map((cat) => (
                        <CategoryTile
                            key={cat.id}
                            cat={cat}
                            image={categoryCoverForDay(cat.id, storeDayNumber(), cat.image)}
                            empty={!products.some((p) => p.categoryId === cat.id)}
                        />
                    ))}
                </div>
            </section>

            <section className="store-sec store-sec-focus">
                <div className="store-sec-head">
                    <div>
                        <p className="store-eyebrow">مختارات</p>
                        <h2 className="store-sec-title">منتجات مميزة</h2>
                        <p className="store-sec-sub">٤ موديلات مختارة، بتتغير كل يوم</p>
                    </div>
                </div>
                <div className="store-sec-tools">
                    <Link className="store-all" to="/search">عرض الكل ←</Link>
                </div>
                <div className="store-grid store-featured-grid">
                    {featuredToday.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
            </section>

            <section className="store-sec store-sec-focus">
                <div className="store-sec-head">
                    <div>
                        <p className="store-eyebrow">اليوم فقط</p>
                        <h2 className="store-sec-title">عرض اليوم</h2>
                        <p className="store-sec-sub">موديلين مختارين لليوم، وبكرة غيرهم</p>
                    </div>
                </div>
                <div className="store-grid store-offer-grid">
                    {offerToday.map((p) => <ProductCard key={p.id} product={p} badgeSlot />)}
                </div>
            </section>

            {bestToday.length > 0 && (
                <section className="store-sec store-sec-focus">
                    <div className="store-sec-head">
                        <div>
                            <p className="store-eyebrow">مختارات العملاء</p>
                            <h2 className="store-sec-title">الأكثر طلباً</h2>
                        </div>
                    </div>
                    <div className="store-grid store-best-grid">
                        {bestToday.map((p) => <ProductCard key={p.id} product={p} />)}
                    </div>
                </section>
            )}
        </Shell>
    );
}

/* ---------- categories ---------- */

function Categories() {
    const [q, setQ] = useState('');
    const list = useMemo(() => orderedCategories.filter((c) => c.name.includes(q.trim())), [q]);
    return (
        <Shell>
            <nav className="store-crumb" aria-label="مسار"><Link to="/">الرئيسية</Link><span>‹</span><span>الأقسام</span></nav>
            <h1 className="store-title">تصفّح الأقسام</h1>
            <p className="store-lead">اختار قسم لتصفّح المنتجات المتوفرة فيه.</p>
            <label className="store-search">
                <IconSearch size={18} />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث في الأقسام..." aria-label="ابحث في الأقسام" />
            </label>
            <p className="store-count">{list.length} قسم متاح</p>
            <div className="store-catrows">
                {list.map((cat) => <CategoryCard key={cat.id} cat={cat} />)}
            </div>
        </Shell>
    );
}

/* ---------- one category ---------- */

function CategoryPage({ cat }: { cat: Category }) {
    const items = products.filter((p) => p.categoryId === cat.id);
    const [sort, setSort] = useState('newest');
    return (
        <Shell>
            <nav className="store-crumb" aria-label="مسار">
                <Link to="/">الرئيسية</Link><span>‹</span><Link to="/categories">الفئات</Link><span>‹</span><span>{cat.name}</span>
            </nav>
            <h1 className="store-title">{cat.name}</h1>
            <p className="store-count">{items.length} منتج</p>
            <select className="store-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="ترتيب">
                <option value="newest">الأحدث</option>
            </select>
            {items.length > 0 ? (
                <div className="store-grid">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
            ) : (
                <div className="store-empty">
                    <span className="store-empty-icon"><IconClock size={26} /></span>
                    <h2 className="store-empty-title">موديلات {cat.name} لسه بتتجمع</h2>
                    <p className="store-empty-text">أول ما الموديلات توصل هنعرضها هنا. لو محتاج مقاس أو تفصيلة، كلمنا على واتساب وهنرد عليك.</p>
                    <div className="store-empty-actions">
                        <a className="store-btn store-btn-gold" href={store.whatsappLink} target="_blank" rel="noopener noreferrer">
                            <IconWhatsApp size={16} /> كلمنا على واتساب
                        </a>
                        <Link className="store-btn store-btn-ghost" to="/categories">كل الأقسام</Link>
                    </div>
                </div>
            )}
        </Shell>
    );
}

/* ---------- product ---------- */

function ProductPage({ product }: { product: Product }) {
    const [notice, setNotice] = useState('');
    const navigate = useNavigate();
    const { add } = useCart();
    // الموديل ممكن يكون ليه أكتر من صورة (نفس الموديل من زوايا مختلفة): بنعرضهم كمعرض
    const shots = product.photos && product.photos.length > 1 ? product.photos : [product.image];
    const [shot, setShot] = useState(product.image);
    useEffect(() => { setShot(product.image); }, [product.id, product.image]);
    const sameCat = products.filter((p) => p.id !== product.id && p.categoryId === product.categoryId);
    const others = [...sameCat, ...products.filter((p) => p.id !== product.id && p.categoryId !== product.categoryId)].slice(0, 6);
    return (
        <Shell tabbar={false}>
            <div className="pdp">
                <div className="pdp-hero">
                    <div className={`pdp-circle${product.fit === 'contain' ? ' pdp-circle-fit' : ''}`}>
                        <img src={shot} alt={product.name} />
                    </div>
                </div>

                {shots.length > 1 && <div className="pdp-thumbs" role="tablist" aria-label="صور الموديل">
                    {shots.map((s) => (
                        <button
                            key={s}
                            type="button"
                            role="tab"
                            aria-selected={s === shot}
                            className={`pdp-thumb${s === shot ? ' is-on' : ''}`}
                            onClick={() => setShot(s)}
                        >
                            <img src={s} alt="" loading="lazy" decoding="async" />
                        </button>
                    ))}
                </div>}

                {product.clip ? <section className={`pdp-clip${product.videoItem ? ' pdp-clip-tall' : ''}`}>
                    <p className="pdp-clip-cap">فيديو قصير للموديل</p>
                    <video
                        src={product.clip}
                        poster={product.image}
                        style={product.clipAspect ? { aspectRatio: product.clipAspect } : undefined}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label={`فيديو ${product.name}`}
                    />
                </section> : null}

                <h1 className="pdp-title">{product.name}</h1>
                <p className="pdp-short">{product.short}</p>
                {product.priceLabel && <p className="pdp-price pdp-price-range">{product.priceLabel}</p>}
                {product.priceNote && <p className="pdp-price-note">{product.priceNote}</p>}
                <a className="pdp-cta" href="#order"><IconBolt size={18} /> اطلب دلوقتي</a>

                <section className="pdp-order" id="order">
                    <p className="pdp-order-tag"><IconBolt size={14} /> اطلب الموديل</p>
                    <h2 className="pdp-order-name">{product.name}</h2>
                    {product.priceLabel && <p className="pdp-order-price pdp-order-price-range">{product.priceLabel}</p>}

                    <button type="button" className="pdp-buy" onClick={() => { add(product.id); navigate('/cart'); }}>
                        <IconBolt size={18} /> اطلب الآن
                    </button>
                    <button type="button" className="pdp-add" onClick={() => { add(product.id); setNotice(`اتضاف للسلة: ${product.name} — لسه محتاج تبعتلنا الاستفسار من صفحة السلة`); }}>
                        <IconBag size={18} /> أضف للسلة
                    </button>
                    <a className="store-wa store-wa-wide" href={store.whatsappLink} target="_blank" rel="noopener noreferrer">
                        <IconWhatsApp size={18} /> اسأل على واتساب
                    </a>
                    {notice && <p className="pdp-notice">{notice} — <Link to="/cart">افتح السلة</Link></p>}
                </section>

                <PhotoGrid
                    title={product.categoryId === '720' ? 'موديلات مطبخ تانية' : 'موديلات تانية'}
                    items={others.map((p) => ({ src: p.image, href: `/product/${p.id}`, label: p.name }))}
                />

                <section className="pdp-about">
                    <h2 className="pdp-h2">عن المنتج</h2>
                    <p>{product.long}</p>
                </section>

                <div className="pdp-links">
                    <a href="#order">الخصوصية</a>
                    <a href="#order">الشروط</a>
                    <a href="#order">الاسترجاع</a>
                    <Link to="/contact">تواصل معنا</Link>
                </div>
            </div>

            <div className="pdp-bar">
                <div>
                    <p className="pdp-bar-name">{product.name}</p>
                    {product.priceShort && <p className="pdp-bar-price">{product.priceShort}</p>}
                </div>
                <div className="pdp-bar-actions">
                    <a className="pdp-bar-wa" href={store.whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="كلمنا على واتساب">
                        <IconWhatsApp size={20} />
                    </a>
                    <button type="button" className="pdp-bar-btn" onClick={() => setNotice(`هتطلب: ${product.name}`)}>اطلب الآن</button>
                </div>
            </div>
        </Shell>
    );
}

/* ---------- search ---------- */

function SearchPage() {
    const [q, setQ] = useState('');
    const [cat, setCat] = useState('all');
    const [sort, setSort] = useState('default');
    const list = products.filter((p) => (cat === 'all' || p.categoryId === cat) && p.name.includes(q.trim()));
    return (
        <Shell>
            <h1 className="store-title">تصفّح المنتجات</h1>
            <p className="store-lead">ابحث، فلتر، رتب، اعثر على اللي بتدور عليه.</p>
            <label className="store-search">
                <IconSearch size={18} />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث عن منتج..." aria-label="ابحث عن منتج" />
            </label>
            <select className="store-select" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="الفئة">
                <option value="all">كل الفئات</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select className="store-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="الترتيب">
                <option value="default">الترتيب الافتراضي</option>
            </select>
            <p className="store-count">{list.length} منتج</p>
            {list.length > 0
                ? <div className="store-grid">{list.map((p) => <ProductCard key={p.id} product={p} action="أضف للسلة" />)}</div>
                : <p className="store-empty-line">مفيش منتجات مطابقة للبحث ده.</p>}
        </Shell>
    );
}

/* ---------- simple pages ---------- */

function EmptyCard({ icon, title, text, a, b }: { icon: React.ReactNode; title: string; text: string; a: [string, string]; b: [string, string] }) {
    return (
        <div className="store-empty">
            <span className="store-empty-icon">{icon}</span>
            <h2 className="store-empty-title">{title}</h2>
            <p className="store-empty-text">{text}</p>
            <div className="store-empty-actions">
                <Link className="store-btn store-btn-gold" to={a[1]}>{a[0]}</Link>
                <Link className="store-btn store-btn-ghost" to={b[1]}>{b[0]}</Link>
            </div>
        </div>
    );
}

function CartPage() {
    const { items, count, setQty, remove, clear, orderLink } = useCart();
    if (items.length === 0) {
        return (
            <Shell>
                <div className="store-head-card">
                    <div>
                        <h1 className="store-head-card-title">سلة المشتريات</h1>
                        <p className="store-head-card-sub">لسه ما ضفتش أي منتج</p>
                    </div>
                    <span className="store-head-card-icon"><IconCart size={20} /></span>
                </div>
                <EmptyCard
                    icon={<IconCart size={30} />}
                    title="السلة فاضية"
                    text="ضيف الموديلات اللي عجبتك من أي قسم، وبعدها اسأل عنها على واتساب في رسالة واحدة فيها الموديلات والكميات."
                    a={['ابدأ التسوّق', '/']}
                    b={['تصفح الفئات', '/categories']}
                />
            </Shell>
        );
    }
    return (
        <Shell>
            <div className="store-head-card">
                <div>
                    <h1 className="store-head-card-title">سلة المشتريات</h1>
                    <p className="store-head-card-sub">{count} قطعة في {items.length} موديل</p>
                </div>
                <span className="store-head-card-icon"><IconCart size={20} /></span>
            </div>

            <ul className="cart-list">
                {items.map((it) => (
                    <li key={it.product.id} className="cart-row">
                        <Link to={`/product/${it.product.id}`} className="cart-thumb">
                            <img src={it.product.image} alt={it.product.name} />
                        </Link>
                        <div className="cart-info">
                            <Link to={`/product/${it.product.id}`} className="cart-name">{it.product.name}</Link>
                            <div className="cart-qty">
                                <button type="button" onClick={() => setQty(it.product.id, it.qty - 1)} aria-label={`تقليل كمية ${it.product.name}`}>−</button>
                                <span className="cart-qty-n">{it.qty}</span>
                                <button type="button" onClick={() => setQty(it.product.id, it.qty + 1)} aria-label={`زيادة كمية ${it.product.name}`}>+</button>
                            </div>
                        </div>
                        <button type="button" className="cart-remove" onClick={() => remove(it.product.id)} aria-label={`حذف ${it.product.name} من السلة`}>
                            <IconClose size={16} />
                        </button>
                    </li>
                ))}
            </ul>

            <div className="cart-foot">
                <a className="cart-checkout" href={orderLink()} target="_blank" rel="noopener noreferrer">
                    <IconWhatsApp size={20} /> اسأل عن الطلب على واتساب
                </a>
                <p className="cart-note">
                    انت بتسأل عن الموديلات، مش بتشتري. الزرار بيفتح واتساب برسالة جاهزة فيها الموديلات والكميات وسؤال عن التوصيل، وتقدر تقراها وتعدّلها قبل ما تبعت.
                    <br />
                    مفيش أي حاجة بتوصل للمتجر غير لما تدوس إرسال بنفسك، ومفيش دفع أونلاين.
                </p>
                <div className="cart-foot-links">
                    <Link to="/categories" className="store-btn store-btn-ghost">كمل تسوّق</Link>
                    <button type="button" className="cart-clear" onClick={clear}>فضّي السلة</button>
                </div>
            </div>
        </Shell>
    );
}

function WishlistPage() {
    return (
        <Shell>
            <div className="store-head-card">
                <div>
                    <h1 className="store-head-card-title">المفضلة</h1>
                    <p className="store-head-card-sub">ابدأ بحفظ منتجاتك المفضلة عشان تلاقيها هنا</p>
                </div>
                <span className="store-head-card-icon"><IconHeart size={20} /></span>
            </div>
            <EmptyCard
                icon={<IconHeart size={30} />}
                title="مفيش منتجات مفضلة لسه"
                text="دوس على أيقونه القلب على أي منتج عشان يتحفظ في المفضلة، وتلاقيه هنا بسهوله لما تحب تشتريه."
                a={['ابدأ التسوّق', '/']}
                b={['تصفح الفئات', '/categories']}
            />
        </Shell>
    );
}

function ContactPage() {
    return (
        <Shell>
            <nav className="store-crumb" aria-label="مسار"><Link to="/">الرئيسية</Link><span>‹</span><span>تواصل معنا</span></nav>
            <h1 className="store-title">تواصل معنا</h1>
            <p className="store-lead">كلم صاحب المصنع على طول على واتساب، أو تعالى لنا في المعرض.</p>

            <div className="store-map">
                <img className="store-map-img" src={mapImg} alt="موقع المتجر على الخريطة" />
                <span className="store-map-credit">© OpenStreetMap</span>
            </div>
            <p className="store-map-note">الموقع على الخريطة بالعنوان، وهيتظبط أكتر لما يوصلنا اللوكيشن بالظبط.</p>

            <div className="store-contact-card">
                <p className="store-contact-label">العنوان</p>
                <p className="store-contact-addr">{store.address}</p>
            </div>

            <a className="store-btn store-btn-gold store-wide-btn" href={mapDirectionsUrl} target="_blank" rel="noreferrer">
                <IconPin size={18} /> افتح الاتجاهات على جوجل ماب
            </a>
            <a className="store-wa store-wa-wide" href={store.whatsappLink} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp size={18} /> للتواصل
            </a>
            <a className="store-fb-line" href={store.facebook} target="_blank" rel="noreferrer">
                <IconFacebook size={16} /> صفحتنا على فيسبوك
            </a>
        </Shell>
    );
}

function AboutPage() {
    return (
        <Shell>
            <nav className="store-crumb" aria-label="مسار"><Link to="/">الصفحة الرئيسية</Link><span>‹</span><span>نبذة عنا</span></nav>
            <h1 className="store-title">{store.name}</h1>
            <div className="store-about">
                <p className="store-about-text">{store.aboutText}</p>
            </div>
        </Shell>
    );
}

/* ---------- لعبة «ذوقك إيه؟» ---------- */
// اللعبة كلها على المتجر نفسه: ٥ أسئلة بصور موديلات حقيقية من products.json،
// وفي الآخر نتيجة (كلاسيك / مودرن / نيو كلاسيك) + ٣ موديلات على نفس الستايل،
// وكارت صورة ينفع يتنزّل ويتنشر على فيسبوك، وزرار مشاركة مباشر.

/* ---------- لعبة المنزل ---------- */

const arabicNum = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);

const loadPhoto = (src: string) => new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
});

const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
};

type GameStep = { key: 'corner' | 'bedroom' | 'dining' | 'kitchen'; cat: string; title: string; room: string };
const gameSteps: GameStep[] = [
    { key: 'corner', cat: '724', title: 'اختار ركنه', room: 'الركنه' },
    { key: 'bedroom', cat: '722', title: 'اختار غرفه نوم', room: 'غرفه النوم' },
    { key: 'dining', cat: '721', title: 'اختار سفره', room: 'السفره' },
    { key: 'kitchen', cat: '720', title: 'اختار مطبخ', room: 'المطبخ' },
];
type GameKey = GameStep['key'];
type GamePicks = Partial<Record<GameKey, Product>>;

const GAME_SECONDS = 10;

const balloonColors = ['#d4b87f', '#e0918f', '#8fbfa5', '#8fa3d4', '#e0b070', '#c69ac6', '#7fc0cc'];

const shuffled = <T,>(list: T[]): T[] => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = a[i];
        a[i] = a[j];
        a[j] = t;
    }
    return a;
};

async function buildHouseCard(playerName: string, picks: GamePicks): Promise<string> {
    try { await (document as Document & { fonts?: FontFaceSet }).fonts?.ready; } catch { /* الخط مش جاهز، بنكمل بخط النظام */ }
    const W = 1080;
    const H = 1350;
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const ctx = cv.getContext('2d');
    if (!ctx) return '';
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#17170f');
    bg.addColorStop(1, '#0c0c0e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(212,184,127,.5)';
    ctx.lineWidth = 6;
    roundRect(ctx, 40, 40, W - 80, H - 80, 34);
    ctx.stroke();

    ctx.fillStyle = '#d4b87f';
    ctx.font = '700 44px Cairo, system-ui, sans-serif';
    ctx.fillText(store.name, W / 2, 148);
    ctx.fillStyle = 'rgba(236,236,238,.6)';
    ctx.font = '400 28px Cairo, system-ui, sans-serif';
    ctx.fillText(store.tagline, W / 2, 196);

    ctx.fillStyle = '#f6efe4';
    ctx.font = '800 62px Cairo, system-ui, sans-serif';
    ctx.fillText(`مبروك المنزل يا ${playerName}`, W / 2, 296);

    const imgs = await Promise.all(gameSteps.map((s) => {
        const p = picks[s.key];
        return p ? loadPhoto(p.image) : Promise.resolve(null);
    }));
    const gw = 400;
    const gh = 300;
    const gap = 32;
    const x0 = (W - (gw * 2 + gap)) / 2;
    const y0 = 380;
    gameSteps.forEach((s, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const bx = x0 + col * (gw + gap);
        const by = y0 + row * (gh + gap + 56);
        ctx.save();
        roundRect(ctx, bx, by, gw, gh, 22);
        ctx.clip();
        const img = imgs[i];
        if (img) {
            const sc = Math.max(gw / img.width, gh / img.height);
            const dw = img.width * sc;
            const dh = img.height * sc;
            ctx.drawImage(img, bx + (gw - dw) / 2, by + (gh - dh) / 2, dw, dh);
        } else {
            ctx.fillStyle = '#1c1c1e';
            ctx.fillRect(bx, by, gw, gh);
        }
        ctx.restore();
        ctx.strokeStyle = 'rgba(212,184,127,.35)';
        ctx.lineWidth = 3;
        roundRect(ctx, bx, by, gw, gh, 22);
        ctx.stroke();
        ctx.fillStyle = 'rgba(236,236,238,.88)';
        ctx.font = '600 24px Cairo, system-ui, sans-serif';
        ctx.fillText(picks[s.key]?.name ?? s.room, bx + gw / 2, by + gh + 34);
    });

    ctx.fillStyle = '#d4b87f';
    ctx.font = '700 32px Cairo, system-ui, sans-serif';
    ctx.fillText(`${location.host}/game`, W / 2, 1244);
    ctx.fillStyle = 'rgba(236,236,238,.72)';
    ctx.font = '400 26px Cairo, system-ui, sans-serif';
    ctx.fillText('ابني بيتك إنت كمان وابعت اللعبه لصحابك', W / 2, 1296);
    return cv.toDataURL('image/png');
}

function GamePage() {
    const [stage, setStage] = useState<'name' | 'pick' | 'result'>('name');
    const [playerName, setPlayerName] = useState('');
    const [step, setStep] = useState(0);
    const [picks, setPicks] = useState<GamePicks>({});
    const [popped, setPopped] = useState<number[]>([]);
    const [card, setCard] = useState('');
    const [copied, setCopied] = useState(false);
    const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
    const [timeUp, setTimeUp] = useState(false);
    const [inside, setInside] = useState(false);
    const [entering, setEntering] = useState(false);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const audioRef = useRef<AudioContext | null>(null);

    // كل لاعب بيشوف ٦ موديلات عشوائية من كل قسم، مرة واحدة في كل جلسة لعب.
    const pools = useMemo(() => {
        const out: Record<string, Product[]> = {};
        gameSteps.forEach((s) => {
            out[s.key] = shuffled(products.filter((p) => p.categoryId === s.cat)).slice(0, 6);
        });
        return out;
    }, []);

    const total = gameSteps.length;
    const cleanName = playerName.trim();
    const allPopped = popped.length >= balloonColors.length;
    const gameUrl = `${window.location.origin}/game`;

    useEffect(() => {
        if (stage === 'name') inputRef.current?.focus();
    }, [stage]);

    useEffect(() => {
        if (stage !== 'result') return;
        let cancelled = false;
        buildHouseCard(cleanName, picks)
            .then((url) => { if (!cancelled) setCard(url); })
            .catch(() => { if (!cancelled) setCard(''); });
        return () => { cancelled = true; };
    }, [stage, cleanName, picks]);

    // صوت بكاء مرح وقت ما الوقت يخلص: تلات نغمات هابطة بفيبراتو، من غير أي ملف صوتي.
    const playCry = () => {
        try {
            const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
            if (!Ctx) return;
            if (!audioRef.current) audioRef.current = new Ctx();
            const ctx = audioRef.current;
            void ctx.resume();
            const t0 = ctx.currentTime + 0.03;
            [0, 0.44, 0.88].forEach((offset, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                const lp = ctx.createBiquadFilter();
                const lfo = ctx.createOscillator();
                const lfoGain = ctx.createGain();
                lp.type = 'lowpass';
                lp.frequency.value = 1300;
                osc.type = 'sawtooth';
                const f0 = 430 - i * 55;
                osc.frequency.setValueAtTime(f0, t0 + offset);
                osc.frequency.linearRampToValueAtTime(f0 * 0.52, t0 + offset + 0.4);
                lfo.frequency.value = 7;
                lfoGain.gain.value = 20;
                lfo.connect(lfoGain);
                lfoGain.connect(osc.frequency);
                gain.gain.setValueAtTime(0.0001, t0 + offset);
                gain.gain.exponentialRampToValueAtTime(0.2, t0 + offset + 0.06);
                gain.gain.exponentialRampToValueAtTime(0.0001, t0 + offset + 0.42);
                osc.connect(lp);
                lp.connect(gain);
                gain.connect(ctx.destination);
                osc.start(t0 + offset);
                lfo.start(t0 + offset);
                osc.stop(t0 + offset + 0.44);
                lfo.stop(t0 + offset + 0.44);
            });
        } catch { /* الصوت مش متاح، اللعبه بتكمل عادي */ }
    };

    const audioCtx = () => {
        try {
            const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
            if (!Ctx) return null;
            if (!audioRef.current) audioRef.current = new Ctx();
            void audioRef.current.resume();
            return audioRef.current;
        } catch { return null; }
    };

    const noise = (ctx: AudioContext, dur: number) => {
        const buf = ctx.createBuffer(1, Math.max(1, Math.floor(ctx.sampleRate * dur)), ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
        return buf;
    };

    // فرقعة البالون: نويز قصير بينزل في التردد.
    const playPop = () => {
        const ctx = audioCtx();
        if (!ctx) return;
        const t = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = noise(ctx, 0.09);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(2200, t);
        bp.frequency.exponentialRampToValueAtTime(700, t + 0.08);
        bp.Q.value = 1.4;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.4, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(t);
    };

    const playClap = (ctx: AudioContext, at: number) => {
        const src = ctx.createBufferSource();
        src.buffer = noise(ctx, 0.06);
        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 1400;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.18, at);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.07);
        src.connect(hp);
        hp.connect(g);
        g.connect(ctx.destination);
        src.start(at);
    };

    // زغرودة: نغمتين بفيبراتو سريع طالعين ونازلين.
    const playZaghroota = (ctx: AudioContext, at: number) => {
        [0, 0.06].forEach((offset, i) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            const lfo = ctx.createOscillator();
            const lg = ctx.createGain();
            osc.type = 'triangle';
            const base = 760 + i * 210;
            osc.frequency.setValueAtTime(base, at);
            osc.frequency.linearRampToValueAtTime(base * 1.28, at + 0.22);
            osc.frequency.linearRampToValueAtTime(base * 0.92, at + 1);
            lfo.frequency.value = 21;
            lg.gain.value = 85;
            lfo.connect(lg);
            lg.connect(osc.frequency);
            g.gain.setValueAtTime(0.0001, at);
            g.gain.exponentialRampToValueAtTime(0.075, at + 0.08);
            g.gain.exponentialRampToValueAtTime(0.0001, at + 1.15);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(at + offset);
            lfo.start(at + offset);
            osc.stop(at + 1.2);
            lfo.stop(at + 1.2);
        });
    };

    // دخلة الفرح: أربع نغمات طالعه زي المزيكا.
    const playFanfare = (at?: number) => {
        const ctx = audioCtx();
        if (!ctx) return;
        const t0 = at ?? ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = freq;
            const start = t0 + i * 0.11;
            g.gain.setValueAtTime(0.0001, start);
            g.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(start);
            osc.stop(start + 0.3);
        });
    };

    const playCheer = () => {
        const ctx = audioCtx();
        if (!ctx) return;
        const t0 = ctx.currentTime + 0.05;
        playFanfare(t0);
        for (let i = 0; i < 14; i += 1) playClap(ctx, t0 + 0.15 + i * 0.06 + Math.random() * 0.03);
        playZaghroota(ctx, t0 + 0.2);
    };

    const popBalloon = (i: number) => {
        if (popped.includes(i)) return;
        playPop();
        const next = [...popped, i];
        setPopped(next);
        if (next.length >= balloonColors.length) window.setTimeout(playCheer, 140);
    };

    const enterHouse = () => {
        if (entering) return;
        setEntering(true);
        playFanfare();
        window.setTimeout(() => setInside(true), 1450);
    };

    // التايمر بيبدأ مع أول خطوه اختيار، وبيمشي على كل خطوات اللعب.
    useEffect(() => {
        if (stage !== 'pick' || timeUp) return undefined;
        const started = Date.now();
        const id = window.setInterval(() => {
            const left = GAME_SECONDS - (Date.now() - started) / 1000;
            setTimeLeft(Math.max(0, left));
            if (left <= 0) {
                window.clearInterval(id);
                setTimeUp(true);
                playCry();
            }
        }, 100);
        return () => window.clearInterval(id);
    }, [stage, timeUp]);

    const retry = () => {
        setStage('pick');
        setStep(0);
        setPicks({});
        setPopped([]);
        setCard('');
        setTimeLeft(GAME_SECONDS);
        setTimeUp(false);
        setInside(false);
        setEntering(false);
    };

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(gameUrl);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2200);
        } catch { /* المتصفح منع النسخ */ }
    };

    const choose = (key: GameKey, p: Product) => {
        setPicks((prev) => ({ ...prev, [key]: p }));
        if (step + 1 >= total) setStage('result');
        else setStep(step + 1);
    };
    const restart = () => {
        setStage('name');
        setStep(0);
        setPicks({});
        setPopped([]);
        setCard('');
        setPlayerName('');
        setTimeLeft(GAME_SECONDS);
        setTimeUp(false);
        setInside(false);
        setEntering(false);
    };

    const shareText = `مبروك المنزل يا ${cleanName}! بنيت بيتي في لعبة موبيليات المصطفى — اختار إنت كمان وابني بيتك: ${gameUrl}`;
    const waShare = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    const fbShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(gameUrl)}`;
    const nativeShare = async () => {
        const nav = navigator as Navigator & { share?: (data: { title?: string; text?: string; url?: string }) => Promise<void> };
        if (!nav.share) { await copyLink(); return; }
        try {
            await nav.share({ title: 'لعبة موبيليات المصطفى', text: shareText, url: gameUrl });
        } catch { /* اللاعب قفل نافذة المشاركة */ }
    };

    return (
        <Shell>
            <nav className="store-crumb" aria-label="مسار"><Link to="/">الصفحة الرئيسية</Link><span>‹</span><span>العب معانا</span></nav>
            {stage === 'name' && (
                <section className="store-game">
                    <p className="store-eyebrow">لعبة موبيليات المصطفى</p>
                    <h1 className="store-game-h">العب معانا: ذوقك إيه؟</h1>
                    <p className="store-game-sub">اكتب اسمك، واختار ركنه وغرفه نوم وسفره ومطبخ من شغلنا، وهنبني بيتك ونحتفل بيك.</p>
                    <form
                        className="store-game-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (cleanName.length >= 2) setStage('pick');
                        }}
                    >
                        <label className="store-game-lbl" htmlFor="player-name">اسمك</label>
                        <input
                            id="player-name"
                            ref={inputRef}
                            className="store-game-input"
                            value={playerName}
                            onChange={(e) => setPlayerName(e.target.value)}
                            placeholder="اكتب اسمك هنا"
                            maxLength={20}
                            autoComplete="off"
                            enterKeyHint="go"
                        />
                        <button className="store-btn store-btn-gold store-game-go" type="submit" disabled={cleanName.length < 2}>يلا بينا</button>
                    </form>
                    <p className="store-game-stepsline">ركنه · غرفه نوم · سفره · مطبخ</p>
                </section>
            )}
            {stage === 'pick' && (
                <section className="store-game">
                    <div className={`store-timer${timeLeft <= 3 ? ' store-timer-hot' : ''}`} aria-live="polite">
                        <span className="store-timer-num">{arabicNum(Math.ceil(timeLeft))}</span>
                        <span className="store-timer-lbl">ثانيه باقيه</span>
                        <span className="store-timer-bar"><span style={{ width: `${Math.max(0, (timeLeft / GAME_SECONDS) * 100)}%` }} /></span>
                    </div>
                    <div className="store-quiz-top">
                        <p className="store-quiz-step">{`خطوه ${arabicNum(step + 1)} من ${arabicNum(total)}`}</p>
                        <div className="store-quiz-bar"><span style={{ width: `${(step / total) * 100}%` }} /></div>
                    </div>
                    <h1 className="store-game-h">{gameSteps[step].title}</h1>
                    <p className="store-game-sub">دوس على اللي على ذوقك</p>
                    <div className="store-game-grid">
                        {(pools[gameSteps[step].key] ?? []).map((p) => (
                            <button key={p.id} type="button" className="store-game-opt" onClick={() => choose(gameSteps[step].key, p)}>
                                <img src={p.image} alt={p.name} loading="lazy" />
                                <span>{p.name}</span>
                            </button>
                        ))}
                    </div>
                    <div className="store-game-nav">
                        {step > 0 && <button type="button" className="store-quiz-back" onClick={() => setStep(step - 1)}>رجوع للي فات</button>}
                        <button type="button" className="store-quiz-back" onClick={restart}>ابدأ من الأول</button>
                    </div>
                </section>
            )}
            {stage === 'result' && (
                <section className="store-game store-game-result">
                    <p className="store-eyebrow">بيت {cleanName}</p>
                    <h1 className="store-game-h store-game-congrats">مبروك المنزل يا {cleanName}</h1>
                    {!inside ? (
                        <div className={`store-scene${entering ? ' store-scene-in' : ''}`}>
                            <div className="store-sky" aria-hidden="true">
                                <span className="store-sun" />
                                <span className="store-cloud c1" />
                                <span className="store-cloud c2" />
                            </div>
                            <div className="store-camera">
                                <div className="store-facade" aria-hidden="true">
                                    <div className="store-roof" />
                                    <div className="store-wall">
                                        <span className="store-plate">بيت {cleanName}</span>
                                        <span className="store-win w1" />
                                        <span className="store-win w2" />
                                        <span className="store-door" />
                                    </div>
                                </div>
                                <div className="store-yard" aria-hidden="true" />
                                <button
                                    type="button"
                                    className={`store-gate${entering ? ' store-gate-open' : ''}`}
                                    onClick={enterHouse}
                                    aria-label="افتح البوابة وادخل البيت"
                                >
                                    <span className="store-gate-leaf left" aria-hidden="true" />
                                    <span className="store-gate-leaf right" aria-hidden="true" />
                                    <span className="store-gate-lbl">{entering ? 'أهلاً بيك' : 'دوس على البوابة وادخل بيتك'}</span>
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="store-inside">
                            <div className="store-balloons">
                                {balloonColors.map((color, i) => (popped.includes(i) ? null : (
                                    <button
                                        key={i}
                                        type="button"
                                        className="store-balloon"
                                        style={{ backgroundColor: color, left: `${4 + i * 13.6}%`, bottom: `${(i % 3) * 26}px`, animationDelay: `${i * 0.26}s` }}
                                        onClick={() => popBalloon(i)}
                                        aria-label="فرقع البالون"
                                    />
                                )))}
                                {allPopped && (
                                    <div className="store-confetti" aria-hidden="true">
                                        {Array.from({ length: 14 }).map((_, i) => (
                                            <span key={i} style={{ background: balloonColors[i % balloonColors.length], left: `${4 + i * 6.6}%`, animationDelay: `${i * 0.05}s` }} />
                                        ))}
                                    </div>
                                )}
                            </div>
                            <p className="store-game-popline">
                                {allPopped ? 'مبروك عليك بيتك 🎉' : `فرقع البالونات (${arabicNum(popped.length)} من ${arabicNum(balloonColors.length)})`}
                            </p>
                            <div className="store-house">
                                <div className="store-house-roof" aria-hidden="true" />
                                <div className="store-house-body">
                                    {gameSteps.map((s) => {
                                        const p = picks[s.key];
                                        if (!p) return null;
                                        return (
                                            <Link key={s.key} to={`/product/${p.id}`} className="store-house-room">
                                                <img src={p.image} alt={p.name} loading="lazy" />
                                                <span className="store-house-room-tag">{s.room}</span>
                                                <span className="store-house-room-name">{p.name}</span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="store-quiz-share">
                                <a className="store-btn store-btn-gold" href={waShare} target="_blank" rel="noopener noreferrer">
                                    <IconWhatsApp size={17} /> ابعت اللعبه على واتساب
                                </a>
                                <button type="button" className="store-btn" onClick={nativeShare}>شارك من موبايلك</button>
                                <a className="store-btn" href={fbShare} target="_blank" rel="noopener noreferrer">
                                    <IconFacebook size={17} /> شارك على فيسبوك
                                </a>
                                <button type="button" className="store-btn" onClick={copyLink}>{copied ? 'اتنسخ اللينك ✓' : 'انسخ لينك اللعبه'}</button>
                                {card && (
                                    <a className="store-btn" href={card} download="بيتك-في-موبيليات-المصطفى.png">
                                        <IconDownload size={17} /> نزّل كارت بيتك
                                    </a>
                                )}
                                <button type="button" className="store-btn" onClick={restart}>العب تاني</button>
                            </div>
                            {card && <img className="store-quiz-card" src={card} alt="كارت بيتك" />}
                            <p className="store-quiz-text">كل مره تلعب فيها بتشوف موديلات مختلفه من شغلنا. اختار على ذوقك، وابعت اللعبه لصحابك يشوفوا هيبنوا بيتهم إزاي.</p>
                        </div>
                    )}
                </section>
            )}
            {timeUp && (
                <div className="store-tears" role="dialog" aria-label="خلص الوقت">
                    <div className="store-tears-drops" aria-hidden="true">
                        {Array.from({ length: 14 }).map((_, i) => (
                            <span
                                key={i}
                                style={{
                                    left: `${3 + i * 7}%`,
                                    animationDelay: `${(i % 7) * 0.16}s`,
                                    animationDuration: `${1.1 + (i % 4) * 0.22}s`,
                                }}
                            />
                        ))}
                    </div>
                    <div className="store-tears-box">
                        <div className="store-tears-face" aria-hidden="true">😭</div>
                        <p className="store-tears-title">خلص الوقت يا {cleanName || 'صاحبي'}!</p>
                        <p className="store-tears-sub">كان عندك ١٠ ثواني تخلص اللعبه كلها. البيت لسه مستنيك، جرب تاني بسرعه.</p>
                        <button type="button" className="store-btn store-btn-gold store-tears-btn" onClick={retry}>حاول تاني</button>
                        <button type="button" className="store-btn store-tears-btn2" onClick={restart}>اغير الاسم</button>
                    </div>
                </div>
            )}
        </Shell>
    );
}

/* ---------- app ---------- */

// التنقّل جوّه الموقع بيفضل واقف عند نفس مكان السكرول، فلما تدوس على صورة موديل بتفتح الصفحة
// في نصّها. الكومبوننت ده بيرجّع الصفحة لأولها مع كل صفحة جديدة.
function ScrollToTop() {
    const { pathname } = useLocation();
    React.useEffect(() => {
        const toTop = () => {
            const el = document.querySelector('.store-page') as HTMLElement | null;
            (el ?? document.body).scrollIntoView({ block: 'start' });
            window.scrollTo(0, 0);
        };
        toTop();
        // الصفحة بتطول وتقصر بعد ما الصور تتحمّل، فبنعيد المحاولة كام مرة عشان ما نرجعش لتحت تاني
        const timers = [120, 320, 700, 1200].map((ms) => window.setTimeout(toTop, ms));
        return () => timers.forEach((t) => window.clearTimeout(t));
    }, [pathname]);
    return null;
}

export function App() {
    return (
        <div className="store" dir="rtl" lang="ar">
            <CartProvider>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/categories" element={<Categories />} />
                {categories.map((c) => <Route key={c.id} path={`/category/${c.id}`} element={<CategoryPage cat={c} />} />)}
                {products.map((p) => <Route key={p.id} path={`/product/${p.id}`} element={<ProductPage product={p} />} />)}
                <Route path="/product" element={<ProductPage product={products[0]} />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/game" element={<GamePage />} />
                <Route path="/quiz" element={<GamePage />} />
            </Routes>
            </CartProvider>
        </div>
    );
}
