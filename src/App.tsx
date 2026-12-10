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
                        <span className="store-codeband-sub">عندك كود موديل؟ اكتبه وتظهر صورته وقسمه وسعره على طول</span>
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
    const sameCat = products.filter((p) => p.id !== product.id && p.categoryId === product.categoryId);
    const others = [...sameCat, ...products.filter((p) => p.id !== product.id && p.categoryId !== product.categoryId)].slice(0, 6);
    return (
        <Shell tabbar={false}>
            <div className="pdp">
                <div className="pdp-hero">
                    <div className={`pdp-circle${product.fit === 'contain' ? ' pdp-circle-fit' : ''}`}>
                        <img src={product.image} alt={product.name} />
                    </div>
                </div>

                {product.clip ? <section className={`pdp-clip${product.videoItem ? ' pdp-clip-tall' : ''}`}>
                    <p className="pdp-clip-cap">فيديو قصير للموديل</p>
                    <video
                        src={product.clip}
                        poster={product.image}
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
            </Routes>
            </CartProvider>
        </div>
    );
}
