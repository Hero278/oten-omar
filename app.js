const CONFIG_URL = 'https://script.google.com/macros/s/AKfycbzuLDY57Oq_kOi0HQeAtXautZ7lIqqvCabqeSjAh5I6GBQoRnMEWUa9SbnsNcDQKuV-iA/exec?action=config';
const ORDER_URL = 'https://script.google.com/macros/s/AKfycbzuLDY57Oq_kOi0HQeAtXautZ7lIqqvCabqeSjAh5I6GBQoRnMEWUa9SbnsNcDQKuV-iA/exec';
const CODE_URL = ORDER_URL + '?action=code';

const PHOTOS = {};
['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'].forEach((k) => { PHOTOS[k] = 'photos/' + k + '.webp'; });
const HERO = 'photos/hero.webp';

const FALLBACK_PRODUCTS = [
  { id: 'p1', cat: 'women', name: 'بليزر أوفرسايز أسود', price: 2450, tag: 'جديد', photo: 'p1', sizes: ['S', 'M', 'L', 'XL'], desc: 'بليزر بقصة واسعة من قماش صوف مخلوط، بطانة كاملة وأزرار مطفية. قطعة أساسية ترفع أي لوك، من الشغل للخروج.' },
  { id: 'p2', cat: 'women', name: 'فستان ساتان ميدي', price: 1890, tag: 'جديد', photo: 'p2', sizes: ['XS', 'S', 'M', 'L'], desc: 'فستان ساتان بقصة انسيابية وحمالات رفيعة، لون شامبين فاخر. مثالي للسهرات والمناسبات.' },
  { id: 'p3', cat: 'women', name: 'بنطلون وايد ليج', price: 1250, photo: 'p3', sizes: ['S', 'M', 'L', 'XL'], desc: 'بنطلون بخصر عالي وقصة واسعة بلون بيج، قماش مريح بمظهر رسمي أنيق.' },
  { id: 'p4', cat: 'women', name: 'سويتر تريكو أوفرسايز', price: 1150, photo: 'p4', sizes: ['S', 'M', 'L'], desc: 'سويتر تريكو ثقيل بلون كريمي، ملمس ناعم ودفء حقيقي لأيام الشتاء.' },
  { id: 'p5', cat: 'men', name: 'قميص أوكسفورد أبيض', price: 950, photo: 'p5', sizes: ['M', 'L', 'XL', 'XXL'], desc: 'قميص أوكسفورد قطن ١٠٠٪ بقصة مضبوطة، قطعة لا تغيب عن أي دولاب.' },
  { id: 'p6', cat: 'men', name: 'جاكيت جينز', price: 1650, tag: 'الأكثر مبيعًا', photo: 'p6', sizes: ['M', 'L', 'XL', 'XXL'], desc: 'جاكيت جينز بغسلة زرقاء كلاسيكية، خامة تقيلة تعيش معاك سنين.' },
  { id: 'p7', cat: 'men', name: 'تيشيرت أسود تقيل', price: 450, photo: 'p7', sizes: ['M', 'L', 'XL', 'XXL'], desc: 'تيشيرت قطن ثقيل ٢٢٠ جرام بقصة أوفرسايز، أسود عميق لا يبهت.' },
  { id: 'p8', cat: 'women', name: 'ترنش كوت كلاسيك', price: 2990, tag: 'قطع محدودة', photo: 'p8', sizes: ['S', 'M', 'L'], desc: 'ترنش كوت بيج بحزام خصر، تصميم خالد بخامة مقاومة للماء الخفيف.' }
];

const FALLBACK_CONTENT = {
  announce: 'شحن لكل المحافظات · الدفع عند الاستلام · استبدال خلال 14 يوم',
  hero_eyebrow: 'مجموعة الشتاء',
  hero_title: 'هدوء الشكل، راحة اللبس',
  hero_sub: 'قطع أساسية بخامات كويسة وسعر عادل، تتلبس كل يوم.',
  hero_cta: 'اتفرج على المجموعة',
  ship_fee: '60',
  free_ship_over: '3000',
  whatsapp: '201098644822',
  shipping_text: 'بنشحن لكل محافظات مصر خلال ٢ إلى ٤ أيام عمل. الشحن 60 جنيه، ومجاني للطلبات فوق 3000 جنيه.',
  returns_text: 'لو المقاس مش مظبوط أو القطعة مش عاجبتك، استبدلها أو ارجعها خلال 14 يوم من الاستلام بحالتها الأصلية وبالتيكت.',
  about_text: 'متجر ملابس مصري بيقدم قطع أساسية بخامات كويسة وسعر عادل. اطلب أونلاين والدفع عند الاستلام أو بتحويل المحفظة، والتوصيل لباب البيت في أي محافظة.',
  wallet_note: 'هنبعتلك رقم المحفظة على واتساب بعد تأكيد الطلب.'
};

const GOVERNORATES = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القليوبية', 'الدقهلية', 'الشرقية', 'الغربية', 'المنوفية', 'البحيرة', 'كفر الشيخ', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس', 'شمال سيناء', 'جنوب سيناء', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'الوادي الجديد', 'مطروح'];

const S = {
  products: FALLBACK_PRODUCTS,
  content: { ...FALLBACK_CONTENT },
  cart: [],
  view: 'home',
  activeId: null,
  size: '',
  gi: 0,
  flip: {},
  form: { name: '', phone: '', gov: 'القاهرة', addr: '', pay: 'cod' },
  orderNum: '',
  info: 'shipping',
  error: '',
  sending: false,
  code: '',
  codeRule: null,
  codeMsg: ''
};

const money = (n) => Number(n).toLocaleString('en-US');
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const photoOf = (p) => (/^https?:/i.test(String((p && p.photo) || '')) ? p.photo : (PHOTOS[p.photo] || PHOTOS.p1));
// Any image reference: a full uploaded URL or one of the preset keys.
const imgOf = (ref) => (/^https?:/i.test(String(ref || '')) ? ref : (PHOTOS[ref] || PHOTOS.p1));
const CATS = { women: 'نساء', men: 'رجال', kids_boys: 'أطفال ولادي', kids_girls: 'أطفال بناتي' };
const catName = (c) => CATS[c] || CATS.women;
const photosOf = (p) => ((p && p.photos && p.photos.length ? p.photos : [p && p.photo]).filter(Boolean));
const hasBack = (p) => !!(p && p.back && photosOf(p).indexOf(p.back) >= 0);
const active = () => S.products.find((p) => p.id === S.activeId) || null;
const lines = () => S.cart.map((l) => ({ ...l, product: S.products.find((p) => p.id === l.id) })).filter((l) => l.product);
const subtotal = () => lines().reduce((n, l) => n + l.product.price * l.qty, 0);
const shipFee = () => Number(S.content.ship_fee || 60);
const freeOver = () => Number(S.content.free_ship_over || 0);
// Return window shown on the homepage strip and the checkout consent line follows
// whatever the panel text says, so the store never contradicts itself.
const retDays = () => {
  const m = String(S.content.announce || '').match(/(\d+)\s*يوم/) || String(S.content.returns_text || '').match(/(\d+)\s*يوم/);
  return m ? Number(m[1]) : 14;
};
const codes = () => {
  const out = {};
  Object.keys(S.content || {}).forEach((k) => {
    if (!/^code:/i.test(k)) return;
    try {
      const v = JSON.parse(S.content[k] || '{}');
      if (v && v.on !== false) out[String(k).slice(5).trim().toUpperCase()] = v;
    } catch (e) {}
  });
  return out;
};
const appliedCode = () => {
  const r = S.codeRule;
  if (r) {
    if (subtotal() === 0) return null;
    if (Number(r.min || 0) > 0 && subtotal() < Number(r.min)) return null;
    return { t: r.type, v: Number(r.value || 0), min: Number(r.min || 0) };
  }
  const c = codes()[String(S.code || '').trim().toUpperCase()];
  if (!c || subtotal() === 0) return null;
  const min = Number(c.min || 0);
  if (min > 0 && subtotal() < min) return null;
  return c;
};
const discount = () => {
  const c = appliedCode();
  if (!c) return 0;
  const v = Number(c.v || 0);
  const amt = c.t === 'fixed' ? v : Math.round((subtotal() * v) / 100);
  return Math.max(0, Math.min(amt, subtotal()));
};
const net = () => Math.max(0, subtotal() - discount());
const shipping = () => (subtotal() === 0 || (freeOver() > 0 && subtotal() >= freeOver()) ? 0 : shipFee());
const total = () => net() + shipping();
const count = () => S.cart.reduce((n, l) => n + l.qty, 0);
const offPct = (p) => (p.old && Number(p.old) > Number(p.price) ? Math.round((1 - Number(p.price) / Number(p.old)) * 100) : 0);

function header() {
  return `
  <div class="oten-announce"><span>${esc(S.content.announce)}</span></div>
  <header class="oten-hdr">
    <div class="oten-hdr-in">
      <button class="oten-hamb" data-go="home" aria-label="القائمة"><span></span><span></span><span></span></button>
      <button class="oten-mark" data-go="home" aria-label="Oten Omar — أوتن عمر"><span class="oten-mark-l">OTEN</span><span class="oten-mark-s">أوتن عمر</span></button>
      <button class="oten-bag" data-go="cart">الحقيبة${count() ? '<em>' + count() + '</em>' : ''}</button>
    </div>
    <nav class="oten-nav">
      <button data-go="new">وصل حديثًا</button>
      <button data-go="men">رجال</button>
      <button data-go="women">نساء</button>
      <button data-go="kids_boys">أطفال ولادي</button>
      <button data-go="kids_girls">أطفال بناتي</button>
      <button data-go="hanger">الشماعة</button>
      <button data-go="info" data-info="about">عن المتجر</button>
    </nav>
  </header>`;
}

function footer() {
  return `
  <footer class="oten-foot">
    <div class="oten-foot-grid">
      <div>
        <p class="oten-foot-title">المتجر</p>
        <button data-go="new">وصل حديثًا</button>
        <button data-go="women">نساء</button>
        <button data-go="men">رجال</button>
        <button data-go="kids_boys">أطفال ولادي</button>
        <button data-go="kids_girls">أطفال بناتي</button>
      </div>
      <div>
        <p class="oten-foot-title">المساعدة</p>
        <button data-go="info" data-info="shipping">الشحن</button>
        <button data-go="info" data-info="returns">الاستبدال</button>
        <a href="https://wa.me/${esc(S.content.whatsapp)}" target="_blank" rel="noreferrer">واتساب</a>
      </div>
      <div>
        <p class="oten-foot-title">Oten Omar</p>
        <button data-go="info" data-info="about">عن المتجر</button>
        <p class="oten-fine">أوتن عمر · القاهرة، مصر</p>
      </div>
    </div>
    <p class="oten-copy">© ${new Date().getFullYear()} Oten Omar · أوتن عمر — كل الحقوق محفوظة</p>
  </footer>`;
}

function card(p) {
  const off = p.available === false;
  return `<button class="oten-card${off ? ' soldout' : ''}" data-open="${p.id}">
    <span class="oten-card-img"><img src="${photoOf(p)}" alt="${esc(p.name)}" loading="lazy">${p.tag ? '<em>' + esc(p.tag) + '</em>' : ''}${off ? '<i class="oten-out">غير متاح</i>' : ''}${offPct(p) ? '<b class="oten-off">-' + offPct(p) + '%</b>' : ''}</span>
    <span class="oten-card-name">${esc(p.name)}</span>
    <span class="oten-card-price">${money(p.price)} ج.م${p.old && p.old > p.price ? '<s>' + money(p.old) + ' ج.م</s>' : ''}</span>
  </button>`;
}

const firstPhoto = (cat) => { const p = S.products.find((x) => x.cat === cat); return p ? photoOf(p) : PHOTOS.p1; };

function homeView() {
  const news = S.products.slice(0, 4);
  const tile = (go, label, sub, img) => `<button class="oten-cat" data-go="${go}">
      <img src="${img}" alt="${esc(label)}" loading="lazy">
      <span class="oten-cat-txt"><b>${esc(label)}</b><em>${esc(sub)}</em></span>
    </button>`;
  return `<main>
    <section class="oten-hero">
      <img src="${HERO}" alt="مجموعة أوتن">
      <div class="oten-hero-txt">
        <p class="oten-eyebrow">${esc(S.content.hero_eyebrow)}</p>
        <h1>${esc(S.content.hero_title)}</h1>
        <p class="oten-hero-sub">${esc(S.content.hero_sub)}</p>
        <button class="oten-btn oten-btn-light" data-go="new">${esc(S.content.hero_cta)}</button>
      </div>
    </section>

    ${hangerStrip()}

    <section class="oten-sec oten-cats">
      ${tile('men', 'رجال', 'المجموعة كاملة', firstPhoto('men'))}
      ${tile('women', 'نساء', 'المجموعة كاملة', firstPhoto('women'))}
      ${tile('kids_boys', 'أطفال', 'ولادي وبناتي', firstPhoto('kids_boys') || firstPhoto('kids_girls'))}
    </section>

    <section class="oten-sec">
      <div class="oten-sec-head"><h2>وصل حديثًا</h2><button data-go="new">شوف الكل</button></div>
      <div class="oten-grid">${news.map(card).join('')}</div>
    </section>

    <section class="oten-editorial">
      <img src="${PHOTOS.p3}" alt="">
      <div>
        <p class="oten-eyebrow">عن أوتن</p>
        <h2>لبس يومي بيتلبس بجد</h2>
        <p>${esc(S.content.about_text)}</p>
        <button class="oten-btn" data-go="info" data-info="about">اعرف أكتر</button>
      </div>
    </section>

    <section class="oten-strip">
      <div><b>شحن لكل المحافظات</b><span>٢–٤ أيام عمل</span></div>
      <div><b>الدفع عند الاستلام</b><span>أو تحويل محفظة</span></div>
      <div><b>استبدال ${retDays()} يوم</b><span>لو المقاس مش مظبوط</span></div>
    </section>
  </main>`;
}

const CAT_LINKS = [['new', 'وصل حديثًا'], ['men', 'رجال'], ['women', 'نساء'], ['kids_boys', 'أطفال ولادي'], ['kids_girls', 'أطفال بناتي']];

// Every category is its own page: header, count, sibling links, then the pieces.
function listView() {
  const title = S.view === 'new' ? 'وصل حديثًا' : catName(S.view);
  const items = S.view === 'new' ? S.products.slice(0, 12) : S.products.filter((p) => p.cat === S.view);
  return `<main class="oten-sec oten-catpage">
    <div class="oten-crumb"><button data-go="home">الرئيسية</button><span>/</span><b>${title}</b></div>
    <header class="oten-cathead">
      <h1>${title}</h1>
      <p>${items.length} قطعة</p>
    </header>
    <nav class="oten-catnav">${CAT_LINKS.map(([g, label]) => `<button class="${S.view === g ? 'on' : ''}" data-go="${g}">${label}</button>`).join('')}</nav>
    <div class="oten-grid oten-grid-4">${items.map(card).join('')}</div>
    ${items.length ? '' : '<p class="oten-empty">مفيش قطع في القسم ده دلوقتي.</p>'}
  </main>`;
}

function productView() {
  const p = active();
  if (!p) return listView();
  const out = p.available === false;
  const imgs = photosOf(p);
  const gi = Math.max(0, Math.min(S.gi || 0, imgs.length - 1));
  const cover = imgs.length ? imgs[gi] : p.photo;
  return `<main class="oten-pdp">
    <div class="oten-pdp-media">
      <div class="oten-pdp-img"><img src="${imgOf(cover)}" alt="${esc(p.name)}"></div>
      ${imgs.length > 1 ? `<div class="oten-shots">${imgs.map((r, i) => `<button class="oten-shot${i === gi ? ' on' : ''}" data-shot="${i}" aria-label="صورة ${i + 1}"><img src="${imgOf(r)}" alt=""></button>`).join('')}</div>` : ''}
    </div>
    <div class="oten-pdp-info">
      <button class="oten-back" data-go="${esc(p.cat)}">→ رجوع</button>
      ${p.tag ? '<p class="oten-eyebrow">' + esc(p.tag) + '</p>' : ''}
      <h1>${esc(p.name)}</h1>
      <p class="oten-price">${money(p.price)} <span>ج.م</span>${p.old && p.old > p.price ? '<s>' + money(p.old) + ' ج.م</s>' : ''}</p>
      <p class="oten-desc">${esc(p.desc)}</p>
      ${p.sizes && p.sizes.length ? `<div class="oten-sizes"><p class="oten-label">المقاس</p><div class="oten-size-row">
        ${p.sizes.map((s) => `<button class="oten-size${s === S.size && !out ? ' on' : ''}" data-size="${esc(s)}"${out ? ' disabled' : ''}>${esc(s)}</button>`).join('')}
      </div></div>` : ''}
      ${out
        ? '<p class="oten-out-note">القطعة دي خلصت دلوقتي. كلمنا على واتساب لو عايز تعرف ميعاد نزولها تاني.</p><button class="oten-btn oten-btn-full" disabled>غير متاح</button>'
        : `<button class="oten-btn oten-btn-full" data-add="${p.id}">أضف للحقيبة</button>`}
      <div class="oten-pdp-notes">
        <p><b>الشحن</b> ${esc(S.content.shipping_text)}</p>
        <p><b>الاستبدال</b> ${esc(S.content.returns_text)}</p>
      </div>
    </div>
  </main>`;
}

// The hanger: pieces hanging side by side, partly overlapping. A piece with a marked
// back image flips front/back when tapped; a piece with one image opens its page.
function hangItems(limit) {
  const items = S.products.filter((p) => p.active !== false).slice(0, limit || 10);
  return items.map((p, i) => {
    const imgs = photosOf(p);
    const front = p.front && imgs.indexOf(p.front) >= 0 ? p.front : imgs[0];
    const flipped = !!(S.flip && S.flip[p.id]) && hasBack(p);
    const shown = flipped ? p.back : front;
    return `<button class="oten-hang${flipped ? ' flipped' : ''}${p.available === false ? ' out' : ''}" data-flip="${esc(p.id)}" style="--i:${i}" aria-label="${esc(p.name)}">
      <span class="oten-hang-rail"></span>
      <span class="oten-hang-hook"></span>
      <span class="oten-hang-img"><img src="${imgOf(shown)}" alt="${esc(p.name)}" loading="lazy"></span>
      <span class="oten-hang-name">${esc(p.name)}</span>
      ${hasBack(p) ? '<span class="oten-hang-tag">' + (flipped ? 'الضهر' : 'الوش') + '</span>' : ''}
      ${p.available === false ? '<span class="oten-hang-out">غير متاح</span>' : ''}
    </button>`;
  }).join('');
}

function hangerStrip() {
  if (!S.products.length) return '';
  return `<section class="oten-hanger-sec oten-hanger-home">
    <div class="oten-sec-head"><h2>الشماعة</h2><button data-go="hanger">شوف كل القطع</button></div>
    <p class="oten-hanger-hint">دوس على أي قطعة تشوف وشها وضهرها</p>
    <div class="oten-hanger">${hangItems(10)}</div>
  </section>`;
}

function hangerPage() {
  return `<main class="oten-sec oten-catpage oten-hanger-page">
    <div class="oten-crumb"><button data-go="home">الرئيسية</button><span>/</span><b>الشماعة</b></div>
    <header class="oten-cathead">
      <h1>الشماعة</h1>
      <p>القطع كلها معلقة — دوس على أي واحدة تشوف الوش والضهر</p>
    </header>
    <div class="oten-hanger oten-hanger-lg">${hangItems(30)}</div>
  </main>`;
}

function cartView() {
  const ls = lines();
  return `<main class="oten-sec oten-cart">
    <div class="oten-crumb"><button data-go="home">الرئيسية</button><span>/</span><b>الحقيبة</b></div>
    <h1 class="oten-page-title">الحقيبة (${count()})</h1>
    ${ls.length ? '' : '<div class="oten-empty"><p>الحقيبة فاضية.</p><button class="oten-btn" data-go="new">اتفرج على المجموعة</button></div>'}
    ${ls.map((l, i) => `<div class="oten-line">
      <img src="${photoOf(l.product)}" alt="${esc(l.product.name)}">
      <div class="oten-line-mid">
        <p class="oten-line-name">${esc(l.product.name)}</p>
        <p class="oten-line-meta">المقاس ${esc(l.size || '—')}</p>
        <p class="oten-line-price">${money(l.product.price)} ج.م</p>
      </div>
      <div class="oten-qty">
        <button data-qty="${i}" data-delta="-1">−</button><span>${l.qty}</span><button data-qty="${i}" data-delta="1">+</button>
      </div>
    </div>`).join('')}
    ${ls.length ? `<div class="oten-sum">
      <div><span>المجموع</span><b>${money(subtotal())} ج.م</b></div>
      <div><span>الشحن</span><b>${shipping() === 0 ? 'مجاني' : money(shipping()) + ' ج.م'}</b></div>
      <div class="oten-sum-total"><span>الإجمالي</span><b>${money(total())} ج.م</b></div>
      <button class="oten-btn oten-btn-full" data-go="checkout">إتمام الطلب</button>
      <p class="oten-fine">الدفع عند الاستلام أو تحويل محفظة. بنأكد الطلب على واتساب قبل الشحن.</p>
    </div>` : ''}
  </main>`;
}

function checkoutView() {
  const f = S.form;
  return `<main class="oten-sec oten-checkout">
    <div class="oten-crumb"><button data-go="cart">→ الحقيبة</button><span>/</span><b>بيانات الطلب</b></div>
    <h1 class="oten-page-title">بيانات التوصيل</h1>
    <div class="oten-form">
      <label><span>الاسم بالكامل</span><input data-f="name" value="${esc(f.name)}" placeholder="مثال: أحمد محمد"></label>
      <label><span>رقم الموبايل</span><input data-f="phone" value="${esc(f.phone)}" inputmode="numeric" placeholder="01xxxxxxxxx" dir="ltr"></label>
      <label><span>المحافظة</span><select data-f="gov">${GOVERNORATES.map((g) => `<option value="${g}"${g === f.gov ? ' selected' : ''}>${g}</option>`).join('')}</select></label>
      <label><span>العنوان بالتفصيل</span><textarea data-f="addr" placeholder="الشارع، رقم العمارة، الدور، الشقة، علامة مميزة">${esc(f.addr)}</textarea></label>
      <div class="oten-pay">
        <span class="oten-label">طريقة الدفع</span>
        <button class="oten-payopt${f.pay === 'cod' ? ' on' : ''}" data-pay="cod"><b>الدفع عند الاستلام</b><small>تدفع للمندوب لما الطلب يوصلك</small></button>
        <button class="oten-payopt${f.pay === 'wallet' ? ' on' : ''}" data-pay="wallet"><b>تحويل محفظة</b><small>${esc(S.content.wallet_note)}</small></button>
      </div>
    </div>
    ${S.error ? '<div class="oten-alert">' + esc(S.error) + '</div>' : ''}
    <div class="oten-code">
      <span class="oten-label">كود الخصم</span>
      <div class="oten-code-row">
        <input id="codeIn" value="${esc(S.code)}" placeholder="مثال: WELCOME10" dir="ltr" autocomplete="off">
        <button class="oten-btn oten-btn-ghost" data-code="1">تطبيق</button>
      </div>
      ${S.codeMsg ? '<p class="oten-code-msg">' + esc(S.codeMsg) + '</p>' : ''}
    </div>
    <div class="oten-sum">
      <div><span>المجموع</span><b>${money(subtotal())} ج.م</b></div>
      ${discount() ? '<div class="oten-disc"><span>الخصم (' + esc(String(S.code).toUpperCase()) + ')</span><b>−' + money(discount()) + ' ج.م</b></div>' : ''}
      <div><span>الشحن</span><b>${shipping() === 0 ? 'مجاني' : money(shipping()) + ' ج.م'}</b></div>
      <div class="oten-sum-total"><span>الإجمالي</span><b>${money(total())} ج.م</b></div>
      <button class="oten-btn oten-btn-full" data-submit="1"${S.sending ? ' disabled' : ''}>${S.sending ? 'بنأكد الطلب…' : 'تأكيد الطلب'}</button>
      <p class="oten-fine">بالضغط على تأكيد الطلب أنت موافق على الشحن والاستبدال خلال ${retDays()} يوم.</p>
    </div>
  </main>`;
}

function doneView() {
  return `<main class="oten-sec oten-done">
    <div class="oten-done-box">
      <div class="oten-check">✓</div>
      <h1>تم استلام طلبك</h1>
      <p class="oten-ordernum">رقم الطلب: <b dir="ltr">${esc(S.orderNum)}</b></p>
      <p>هنكلمك على ${esc(S.form.phone || 'رقمك')} لتأكيد الطلب قبل الشحن.</p>
      <a class="oten-btn oten-btn-full" href="https://wa.me/${esc(S.content.whatsapp)}" target="_blank" rel="noreferrer">كلمنا على واتساب</a>
      <button class="oten-btn oten-btn-ghost oten-btn-full" data-go="home">رجع للمتجر</button>
    </div>
  </main>`;
}

function infoView() {
  const map = { shipping: ['الشحن', S.content.shipping_text], returns: ['الاستبدال والاسترجاع', S.content.returns_text], about: ['عن أوتن عمر', S.content.about_text] };
  const cur = map[S.info] || map.shipping;
  return `<main class="oten-sec oten-info">
    <div class="oten-crumb"><button data-go="home">الرئيسية</button><span>/</span><b>معلومات</b></div>
    <div class="oten-tabs">
      <button class="${S.info === 'shipping' ? 'on' : ''}" data-info="shipping">الشحن</button>
      <button class="${S.info === 'returns' ? 'on' : ''}" data-info="returns">الاستبدال</button>
      <button class="${S.info === 'about' ? 'on' : ''}" data-info="about">عن أوتن</button>
    </div>
    <div class="oten-info-body"><h2>${cur[0]}</h2><p>${esc(cur[1])}</p></div>
  </main>`;
}

function render() {
  const body = S.view === 'home' ? homeView()
    : S.view === 'product' ? productView()
    : S.view === 'hanger' ? hangerPage()
    : S.view === 'cart' ? cartView()
    : S.view === 'checkout' ? checkoutView()
    : S.view === 'done' ? doneView()
    : S.view === 'info' ? infoView()
    : listView();
  document.getElementById('app').innerHTML = `<div class="oten" dir="rtl"><div id="top"></div>${header()}${body}${footer()}</div>`;
  window.scrollTo({ top: 0, behavior: 'auto' });
}

const ROUTES = { home: '#/', new: '#/c/new', women: '#/c/women', men: '#/c/men', kids_boys: '#/c/kids_boys', kids_girls: '#/c/kids_girls', hanger: '#/hanger', cart: '#/bag', checkout: '#/checkout', done: '#/done' };

function hashFor(view) {
  if (view === 'product') return '#/p/' + encodeURIComponent(S.activeId || '');
  if (view === 'info') return '#/info/' + encodeURIComponent(S.info || 'shipping');
  return ROUTES[view] || '#/';
}

// Real pages: each view has its own address, so the back button and a shared link both work.
function go(view) {
  S.view = view;
  S.error = '';
  if (view !== 'product') S.activeId = null;
  const h = hashFor(view);
  if (location.hash !== h) history.pushState(null, '', h);
  render();
}

function applyRoute() {
  const h = location.hash || '#/';
  const pr = h.match(/^#\/p\/(.+)$/);
  if (pr) {
    const id = decodeURIComponent(pr[1]);
    const p = S.products.find((x) => x.id === id);
    S.view = 'product'; S.activeId = id; S.gi = 0;
    if (p) S.size = p.sizes && p.sizes.length ? p.sizes[0] : '';
    render();
    return;
  }
  const inf = h.match(/^#\/info\/(.+)$/);
  if (inf) { S.info = decodeURIComponent(inf[1]); S.view = 'info'; render(); return; }
  const cat = h.match(/^#\/c\/(.+)$/);
  if (cat) { S.view = decodeURIComponent(cat[1]); S.activeId = null; render(); return; }
  if (h === '#/hanger') { S.view = 'hanger'; S.activeId = null; render(); return; }
  if (h === '#/bag') { S.view = 'cart'; render(); return; }
  if (h === '#/checkout') { S.view = 'checkout'; render(); return; }
  if (h === '#/done') { S.view = 'done'; render(); return; }
  S.view = 'home'; S.activeId = null; render();
}

window.addEventListener('popstate', applyRoute);
window.addEventListener('hashchange', applyRoute);

function openProduct(id) {
  const p = S.products.find((x) => x.id === id);
  if (!p) return;
  S.activeId = id;
  S.gi = 0;
  S.size = p.sizes && p.sizes.length ? p.sizes[0] : '';
  go('product');
}

function addToCart(id, size) {
  const p = S.products.find((x) => x.id === id);
  if (!p || p.available === false) return;
  const s = size || (p.sizes.length ? p.sizes[0] : '');
  const i = S.cart.findIndex((l) => l.id === id && l.size === s);
  if (i >= 0) S.cart[i].qty += 1;
  else S.cart.push({ id, size: s, qty: 1 });
  syncCode();
  go('cart');
}

function submitOrder() {
  if (S.sending) return;
  const f = S.form;
  const name = f.name.trim();
  const phone = f.phone.trim();
  if (name.length < 3) { S.error = 'اكتب اسمك بالكامل'; render(); return; }
  if (!/^01[0-9]{9}$/.test(phone)) { S.error = 'رقم الموبايل لازم 11 رقم ويبدأ بـ 01'; render(); return; }
  if (f.addr.trim().length < 8) { S.error = 'اكتب العنوان بالتفصيل'; render(); return; }
  if (!lines().length) { S.error = 'الحقيبة فاضية'; render(); return; }

  const num = 'OT-' + Date.now().toString(36).toUpperCase().slice(-5);
  const items = lines().map((l) => `${l.product.name}${l.size ? ' — مقاس ' + l.size : ''} × ${l.qty}`).join('\n');
  const codeLine = discount() ? `\nكود الخصم: ${String(S.code).toUpperCase()} (−${discount()} ج.م)` : '';
  const payload = {
    num, name, phone, gov: f.gov, addr: f.addr.trim(),
    lines: S.cart.map((l) => ({ id: l.id, size: l.size, qty: l.qty })),
    code: S.code ? String(S.code).toUpperCase() : '',
    subtotal: subtotal(),
    items: `${items}${codeLine}\nالشحن: ${shipping() === 0 ? 'مجاني' : shipping() + ' جنيه'}`,
    total: String(total()),
    pay: f.pay === 'wallet' ? 'تحويل محفظة' : 'الدفع عند الاستلام'
  };
  S.sending = true;
  S.error = '';
  render();
  const finish = () => { S.sending = false; S.orderNum = num; S.cart = []; S.code = ''; S.codeRule = null; S.codeMsg = ''; S.view = 'done'; render(); };
  fetch(ORDER_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(payload) })
    .then(finish).catch(finish);
}

function applyCode() {
  const el = document.getElementById('codeIn');
  const raw = String(el ? el.value : S.code || '').trim().toUpperCase();
  S.code = raw;
  if (!raw) { S.code = ''; S.codeRule = null; S.codeMsg = ''; render(); return; }
  const local = () => {
    const c = codes()[raw];
    if (!c) { S.codeMsg = 'الكود مش صحيح'; render(); return; }
    const min = Number(c.min || 0);
    if (min > 0 && subtotal() < min) { S.codeMsg = 'الكود شغال على طلبات من ' + money(min) + ' ج.م'; render(); return; }
    S.codeRule = { code: raw, type: c.t === 'fixed' ? 'fixed' : 'percent', value: Number(c.v || 0), min };
    S.codeMsg = c.t === 'fixed' ? 'اتطبق خصم ' + money(c.v) + ' ج.م' : 'اتطبق خصم ' + c.v + '%';
    render();
  };
  S.codeMsg = 'بنتأكد من الكود…';
  render();
  fetch(CODE_URL + '&code=' + encodeURIComponent(raw) + '&subtotal=' + subtotal())
    .then((r) => r.json())
    .then((d) => {
      if (!d || !d.ok) {
        S.code = '';
        S.codeRule = null;
        S.codeMsg = d && d.error === 'min' ? 'الكود شغال على طلبات من ' + money(d.min) + ' ج.م' : 'الكود مش صحيح';
        render();
        return;
      }
      S.codeRule = { code: d.code || raw, type: d.type === 'fixed' ? 'fixed' : 'percent', value: Number(d.value || 0), min: Number(d.min || 0) };
      S.codeMsg = d.type === 'fixed' ? 'اتطبق خصم ' + money(d.value) + ' ج.م' : 'اتطبق خصم ' + d.value + '%';
      render();
    })
    .catch(local);
}

// Re-checks a code the customer already applied whenever the bag total changes, so the
// discount on screen always comes from the same place the order total does.
function applyServerCode(d, raw) {
  if (!d || !d.ok) {
    S.codeRule = null;
    S.codeMsg = d && d.error === 'min' ? 'الكود شغال على طلبات من ' + money(d.min) + ' ج.م' : 'الكود مش صحيح';
    return;
  }
  S.codeRule = { code: d.code || raw, type: d.type === 'fixed' ? 'fixed' : 'percent', value: Number(d.value || 0), min: Number(d.min || 0) };
  S.codeMsg = d.type === 'fixed' ? 'اتطبق خصم ' + money(d.value) + ' ج.م' : 'اتطبق خصم ' + d.value + '%';
}

function syncCode() {
  if (!S.code) return;
  const raw = String(S.code).trim().toUpperCase();
  if (subtotal() === 0) { S.codeRule = null; S.codeMsg = ''; return; }
  fetch(CODE_URL + '&code=' + encodeURIComponent(raw) + '&subtotal=' + subtotal())
    .then((r) => r.json())
    .then((d) => { applyServerCode(d, raw); render(); })
    .catch(() => {});
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-go],[data-open],[data-add],[data-size],[data-qty],[data-pay],[data-submit],[data-info],[data-code],[data-shot],[data-flip]');
  if (!t) return;
  if (t.dataset.code) { applyCode(); return; }
  if (t.dataset.info && t.dataset.go === 'info') { S.info = t.dataset.info; go('info'); return; }
  if (t.dataset.info) { S.info = t.dataset.info; render(); return; }
  if (t.dataset.go) { go(t.dataset.go); return; }
  if (t.dataset.shot) { S.gi = Number(t.dataset.shot) || 0; render(); return; }
  if (t.dataset.flip) {
    const p = S.products.find((x) => x.id === t.dataset.flip);
    if (p && hasBack(p)) { S.flip = S.flip || {}; S.flip[p.id] = !S.flip[p.id]; render(); }
    else if (p) { openProduct(p.id); }
    return;
  }
  if (t.dataset.open) { openProduct(t.dataset.open); return; }
  if (t.dataset.size) { S.size = t.dataset.size; render(); return; }
  if (t.dataset.add) { addToCart(t.dataset.add, S.size); return; }
  if (t.dataset.qty) {
    const i = Number(t.dataset.qty);
    const next = S.cart[i].qty + Number(t.dataset.delta);
    if (next <= 0) S.cart.splice(i, 1); else S.cart[i].qty = next;
    syncCode();
    render(); return;
  }
  if (t.dataset.pay) { S.form.pay = t.dataset.pay; render(); return; }
  if (t.dataset.submit) { submitOrder(); }
});

document.addEventListener('input', (e) => {
  const f = e.target.dataset.f;
  if (!f) return;
  S.form[f] = e.target.value;
});

document.addEventListener('change', (e) => {
  const f = e.target.dataset.f;
  if (!f) return;
  S.form[f] = e.target.value;
});

// Cache-buster: the catalog must always reflect the panel, never a cached copy.
fetch(CONFIG_URL + '&t=' + Date.now())
  .then((r) => r.json())
  .then((d) => {
    if (!d || !d.ok) return;
    if (Array.isArray(d.products)) {
      const rows = d.products.filter((p) => p.active !== false && p.name);
      if (rows.length) S.products = rows;
    }
    if (d.content) S.content = { ...FALLBACK_CONTENT, ...d.content };
    render();
  })
  .catch(() => {});

if (location.hash && location.hash !== '#/') applyRoute(); else render();
