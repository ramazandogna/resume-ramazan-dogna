// All words on the hanko page, in English and Turkish. Japanese visitors are
// sent to the 履歴書 viewer instead, so only the seal story and the mail
// templates carry Japanese here.
// Rich text: a { m } part is an achievement the red thread circles.

export type L = 'en' | 'tr';
export type MailLang = 'en' | 'tr' | 'ja';
export type Rich = (string | { m: string })[];

export interface Chapter {
  when: string;
  where: string;
  role: string;
  knot?: string;
  body: string;
  win?: Rich;
  items?: { title: string; body: string; win: Rich; beam?: boolean }[];
}

export const SEAL = {
  kana: 'ドガン・ラマザン',
  latin: 'Ramazan Doğan',
  title: '赤い糸 · akai ito · the red thread',
  lines: [
    { lang: 'TR', text: 'Doğu Asya’da bir inanış vardır: karşılaşması kaderde olan insanları görünmez bir kırmızı ip birbirine bağlar. Bu ip de benim yolumu bağlıyor; yol boyunca her ekibi, her ürünü ve her şehri.' },
    { lang: 'EN', text: 'An East Asian legend says an invisible red thread ties together people who are meant to meet. This one ties my path together: every team, product and city along the way.' },
    { lang: 'JA', text: '出会う運命の人どうしは、見えない赤い糸で結ばれている。この糸は、私が歩んできたチーム、プロダクト、そして街をひとつにつないでいます。' }
  ]
} as const;

const en = {
  nav: { story: 'Story', products: 'Products', japan: 'Japan', contact: 'Get in touch' },
  cv: { button: 'CV', en: 'English CV', enNote: 'PDF · downloads', ja: '履歴書・職務経歴書', jaNote: 'Japanese · opens the page' },
  hero: {
    kicker: 'Tokyo · since April 2026',
    title: 'Full-Stack Software Engineer',
    lead: 'I design and build products, from the first idea until real people use them every day.',
    hint: 'Scroll, and the seal follows the thread. Tap the seal to see what the thread means.',
    scribble: { struck: ['I do everything', 'AI does everything'], rest: 'Agents do most of the work, but someone has to lead them :)' }
  },
  impact: {
    title: 'What happened',
    sub: 'Numbers first. The story behind each one is a tap away.',
    stats: [
      { n: 510, suffix: '+', label: 'enterprise customers on the platform I worked on', more: 'Efilli is Turkey’s leading consent management platform, running on 3,000+ domains. I was part of the team behind it.' },
      { n: 3, label: 'customers bought it while it was still in closed beta', more: 'The Accessibility Platform: a company product whose development I was responsible for.' },
      { n: 100, prefix: '~', label: 'consent banners built for corporate websites', more: 'I designed them for many of Turkey’s top 100 companies, then sat in setup and performance meetings with most of them. Many still use them.' },
      { n: 1000, suffix: '+', label: 'AI-verified cookie records in production', more: 'Crawled with Puppeteer and Redis, checked by AI APIs before they are stored.' },
      { n: 2, suffix: 'M+', label: 'visitors on a blog I wrote as a hobby', more: '60 articles, top 5 on Google for most target keywords.' }
    ]
  },
  story: {
    title: [{ m: 'Intern to owner' }, ' in under three years'] as Rich,
    sub: 'The thread circles what actually worked. A small knot marks every job change.',
    chapters: [
      { when: '2019', where: 'Bilecik', role: 'Computer Engineering', body: 'Started university at Bilecik Şeyh Edebali. On the side I started Umutvadi, a blog, to learn how things really get found on the web.', win: [{ m: '2M+ visitors' }, ' from 60 articles, top 5 on Google for most target keywords.'] },
      { when: 'Jul 2023', where: 'Smartmole’s', role: 'Frontend intern', knot: 'first job', body: 'Learned Material UI on the job while still a student and built the company’s corporate website with React and REST APIs.', win: [{ m: 'Still in use' }, ' by the company today.'] },
      { when: 'Aug 2023', where: 'Efilli', role: 'Frontend intern', knot: 'new team', body: 'Efilli is Turkey’s leading consent platform: 510+ enterprise customers, 3,000+ domains. I built a Chrome extension that finds every subpage of a site, visits each one, works around strict security policies and sends every cookie to the Efilli panel.', win: [{ m: '1.5 years' }, ' in production.'] },
      { when: 'Oct 2023', where: 'Efilli', role: 'Frontend developer, part-time', knot: 'job offer', body: 'The internship ended with a job offer. I built consent banners for corporate websites with React, Vue and TypeScript, plus reusable components and documentation with UnoCSS.', win: [{ m: 'Close to 100 banners' }, '; many of Turkey’s top 100 companies still use them.'] },
      {
        when: 'Feb 2024', where: 'Efilli', role: 'Full-stack developer', knot: 'promoted',
        body: 'The company was in its fastest growth stage, and our team was rewarded for it more than once. This is where I started owning products.',
        items: [
          { title: 'Accessibility Platform, 0 to 1', body: 'Ahead of the European Accessibility Act, I prepared the plan and presented it; it became a new Efilli product. Development was my responsibility: I wrote the backend, planned the frontend with a senior developer, ran the DevOps setup end to end, from zero to one (SSH, Docker, CI/CD, domain, SSL), and shipped it to production.', win: [{ m: 'Sold to 3 customers' }, ' while still in closed beta.'], beam: true },
          { title: 'AI-assisted cookie data system', body: 'Crawls client websites with scheduled Puppeteer and Redis jobs that recover on their own, and checks every cookie with AI APIs before it is stored.', win: [{ m: '1,000+ verified records' }, ' in Efilli’s production database.'] },
          { title: 'Mobile consent test environment', body: 'Built from scratch with React Native to test Efilli’s mobile product.', win: [{ m: 'It became a sales tool' }, ': prospects got their own access and sales used it in live meetings.'] },
          { title: 'Enterprise meetings', body: 'Led technical sales and integration meetings with engineering teams, solving the integration and SEO issues that can follow an install.', win: [{ m: 'Turkey’s largest companies' }, ' were on the other side of the table.'] }
        ]
      },
      { when: 'Jun 2024', where: 'Bilecik', role: 'Graduated', body: 'BSc in Computer Engineering, GPA 3.22, finished while working full time.', win: [{ m: 'Degree done' }, ', job kept.'] },
      { when: 'Dec 2025', where: 'Umutvadi', role: 'Closed the blog', body: 'After six years and 2M+ visitors, Umutvadi had outgrown a hobby. I closed it to make room for what came next.' }
    ] as Chapter[]
  },
  move: {
    title: 'The thread didn’t snap. It got a bow.',
    from: { when: 'March 2026', where: 'İzmir, Türkiye', text: 'I decided to draw a new path in my career. This time the meeting was with Efilli, not a client. Everything was good, but I chose to draw that path in Japan, and I resigned.' },
    to: { when: 'April 2026', where: 'Tokyo, 日本', text: 'Moved to Japan and started Japanese at ISI Language School.' },
    bow: 'a new knot, tied on purpose'
  },
  japan: {
    gloss: 'Building, in Japan.',
    body: 'I study Japanese at ISI in Takadanobaba, at N3 level now, and build for the people around me: a Japanese course for Turkish speakers, a résumé builder for foreigners job-hunting here, a study game for anyone who doesn’t want to study alone.'
  },
  products: {
    title: [{ m: 'One foundation' }, ', products on top'] as Rich,
    sub: 'rei-kit is my open-source Vue design system on npm. Everything tagged “on rei-kit” runs on it.',
    onRei: 'on rei-kit',
    ai: 'AI product',
    open: 'Open',
    beta: 'Beta',
    source: 'Source',
    menu: { boncuk: 'Screen and voice recorder', vokalit: 'A voice as a 3D form', hibi: 'Habit and mood tracker', 'rei-kit': 'Vue design system', 'nihongo-grammar': 'Learn Japanese', kakei: 'Income and expense ledger' },
    all: 'All products',
    live: {
      'rei-kit': { tag: 'Design system', home: 'rei-kit.vercel.app', line: 'Change one attribute. Every surface follows.', facts: ['123 components', '4 materials', '10 palettes'], visit: 'Visit rei-kit' },
      boncuk: { tag: 'Product', home: 'boncuk.ramazandogna.com', line: 'One click, and it is recording.', facts: ['Screen', 'Voice', 'Render', 'v0.2'], visit: 'Visit Boncuk' },
      vokalit: { tag: 'Research & art', home: 'vokalit.ramazandogna.com', line: 'Sound passes. Its form stays.', facts: ['Duration', 'Frequency', 'Level', 'Rust'], visit: 'Visit Vokalit' },
      hibi: { tag: 'App', home: 'hibi-habit.vercel.app', line: 'Days\u00a0go\u00a0by. Hibi keeps\u00a0them.', facts: ['Build', 'Quit', 'Rate', 'Free'], visit: 'Visit Hibi' },
      'nihongo-grammar': { tag: 'App', home: 'reinihongo.vercel.app', line: 'Ten minutes, one section. The rest follows.', facts: ['Grammar', 'Kanji', 'JLPT N5–N3'], visit: 'Open reinihongo' },
      kakei: { tag: 'App', home: 'kakei-money.vercel.app', line: '¥10,000 →\u00a0¥8,000. 20%\u00a0less.', facts: ['In', 'Out', 'Monthly', 'Free'], visit: 'Visit Kakei' }
    },
    blurbs: {
      'rei-kit': '123 accessible Vue 3 components. One attribute switches the material, another the palette, and every palette passes WCAG AA. Published to npm.',
      boncuk: 'A screen and voice recorder that hangs from the top of your screen as a glass eye. It also makes huge videos small. For Mac and Windows, open source, Rust and Tauri; v0.2 is out.',
      vokalit: 'Measures the duration, frequency and level of a voice and gathers them in one 3D form, to edit, turn and print. Built on the sound sculpture research of Prof. Dr. Yusuf Kemal Kemaloğlu. A Rust engine that runs in the browser; the site is in Turkish.',
      hibi: 'Each day is a square, and 365 of them are your year. Mark what you build, what you quit and how you feel, with a note beside it. Four languages, two reminders a day, on every screen, and all of it free.',
      'nihongo-grammar': 'The app I study Japanese with every day, JLPT N5 to N3. Furigana on every kanji, quizzes that bring a miss back until it sticks.',
      kakei: 'Write down what came in and what went out; at the end of the month Kakei tells you what changed since the last. Rent and salary are typed once. Five currencies, four languages, on every screen, and all of it free.',
      kakehashi: 'A Japanese course for Turkish speakers, in the order a school in Japan teaches: 86 days, 2,205 exam questions, access enforced in Postgres.',
      ethicall: 'Technical lead. Anonymous misconduct reports through a web form, AI chat, e-mail, an AI voice line and WhatsApp, under KVKK and the EU directive.',
      lugu: 'English coaching for learners aged 10–16, used by a real coach and real students. Claude drafts the lessons, the coach approves them.',
      'rirekisho-maker': 'A free résumé builder for foreigners job-hunting in Japan. Ten languages, and the preview is the real PDF.',
      'around-the-table': 'A cozy multiplayer building where people study side by side. three.js on Cloudflare Durable Objects, in closed beta.',
      'around-the-table-site': 'The game’s launch website, built on rei-kit, in English and Turkish.'
    } as Record<string, string>,
    moreTitle: 'More work',
    more: {
      'interview-os': 'interview trainer, 292 questions',
      'pixel-powerpoint': 'a pixel-art talk, given in Japanese',
      'rakun-medya': 'agency website',
      'sonic-sculpt': 'sound-to-sculpture desktop studio',
      'local-sales-system': 'offline-first POS for restaurants',
      'scrape-and-compare': 'price scraping & comparison',
      marketplace: 'second-hand marketplace'
    } as Record<string, string>
  },
  langs: {
    title: 'Languages',
    sub: 'The thread winds round each one as far as I can go in it.',
    items: [
      { name: 'Türkçe', level: 'Native', note: 'My mother tongue.', turns: 4.5 },
      { name: 'English', level: 'Professional working', note: 'Daily at work: specs, code reviews, client meetings.', turns: 2.5 },
      { name: '日本語', level: 'Daily conversation · around N3', note: 'Studying full time at ISI since April 2026. No JLPT certificate yet.', turns: 1.08 }
    ]
  },
  skills: {
    title: 'Tools I reach for',
    groups: [
      ['Frontend', 'TypeScript, React, Next.js, Vue 3, Nuxt, React Native'],
      ['Backend & data', 'Node.js, NestJS, Express, PostgreSQL, MongoDB, Redis, BullMQ'],
      ['Automation & AI', 'Puppeteer, Playwright, Chrome Extension APIs, LLM APIs'],
      ['Shipping', 'Docker, GitHub Actions, CI/CD, Linux over SSH, SSL, SSR/SSG, SEO, WCAG']
    ]
  },
  contact: {
    title: [{ m: 'Get in touch' }] as Rich,
    sub: 'Pick what this is about. I’ll write the first lines; your mail app sends it.',
    intents: { hire: ['Hire me', 'a full-time role, in Japan or remote'], project: ['A project', 'freelance or contract work'], hello: ['Just say hi', 'questions, ideas, a coffee in Tokyo'] },
    name: 'Your name',
    company: 'Company (optional)',
    message: 'A few words about it',
    mailLang: 'Write the mail in',
    send: 'Open in my mail app',
    copy: 'Copy address',
    copied: 'Copied'
  },
  footer: 'Drawn by hand: one SVG thread, no animation library.',
  close: 'Close',
  top: 'Back to top',
  settings: 'Language, theme and CV',
  theme: { dark: 'Dark mode', light: 'Light mode' }
};

const tr: typeof en = {
  nav: { story: 'Hikâye', products: 'Ürünler', japan: 'Japonya', contact: 'Bana ulaş' },
  cv: { button: 'CV', en: 'İngilizce CV', enNote: 'PDF · iner', ja: '履歴書・職務経歴書', jaNote: 'Japonca · sayfayı açar' },
  hero: {
    kicker: 'Tokyo · Nisan 2026’dan beri',
    title: 'Full-Stack Yazılım Mühendisi',
    lead: 'Ürünleri fikir aşamasından alıp tasarlıyor, geliştiriyor ve gerçek kullanıcıların her gün kullandığı hâle getiriyorum.',
    hint: 'Kaydır, mühür ipi takip etsin. İpin ne anlama geldiğini görmek için mühre dokun.',
    scribble: { struck: ['Her şeyi ben yapıyorum', 'her şeyi AI yapıyor'], rest: 'İşin çoğunu ajanlar yapıyor, ama onları da birinin yönetmesi gerek :)' }
  },
  impact: {
    title: 'Neler oldu',
    sub: 'Önce sayılar. Her birinin hikâyesi bir dokunuş uzakta.',
    stats: [
      { n: 510, suffix: '+', label: 'kurumsal müşteri, ekibinde yer aldığım platformda', more: 'Efilli, Türkiye’nin lider çerez onay platformu; 3.000+ domainde çalışıyor. Ben de bu platformun ekibindeydim.' },
      { n: 3, label: 'müşteri, ürün daha kapalı betadayken satın aldı', more: 'Erişilebilirlik Platformu: geliştirme sorumluluğunu üstlendiğim bir şirket projesi.' },
      { n: 100, prefix: '~', label: 'kurumsal siteler için çerez banner’ı', more: 'Bu tasarımları Türkiye’nin ilk 100 şirketinin birçoğu için geliştirdim; çoğuyla kurulum ve performans toplantıları yaptık. Birçoğu hâlâ kullanıyor.' },
      { n: 1000, suffix: '+', label: 'AI ile doğrulanmış çerez kaydı canlıda', more: 'Puppeteer ve Redis ile taranıyor, kaydedilmeden önce AI API’leriyle kontrol ediliyor.' },
      { n: 2, suffix: 'M+', label: 'ziyaretçi, hobi olarak yazdığım blogda', more: '60 makale, hedef kelimelerin çoğunda Google’da ilk 5.' }
    ]
  },
  story: {
    title: [{ m: 'Stajyerden ürün sahibine' }, ', üç yıldan kısa sürede'],
    sub: 'İp, gerçekten işe yarayan şeylerin etrafında dolanıyor. Her iş değişikliğinde küçük bir düğüm var.',
    chapters: [
      { when: '2019', where: 'Bilecik', role: 'Bilgisayar Mühendisliği', body: 'Bilecik Şeyh Edebali’de üniversiteye başladım. Bir yandan da web’de bir şeylerin gerçekten nasıl bulunduğunu öğrenmek için Umutvadi adında bir blog açtım.', win: [{ m: '2M+ ziyaretçi' }, ', 60 makaleyle; hedef kelimelerin çoğunda Google’da ilk 5.'] },
      { when: 'Tem 2023', where: 'Smartmole’s', role: 'Frontend stajyeri', knot: 'ilk iş', body: 'Daha öğrenciyken Material UI’ı iş başında öğrendim ve şirketin kurumsal sitesini React ve REST API’lerle geliştirdim.', win: [{ m: 'Hâlâ kullanımda' }, ', şirket bugün de aynı siteyle.'] },
      { when: 'Ağu 2023', where: 'Efilli', role: 'Frontend stajyeri', knot: 'yeni ekip', body: 'Efilli, Türkiye’nin lider çerez onay platformu: 510+ kurumsal müşteri, 3.000+ domain. Bir sitenin tüm alt sayfalarını bulup tek tek gezen, katı güvenlik politikalarını aşan ve tüm çerezleri Efilli paneline gönderen bir Chrome eklentisi geliştirdim.', win: [{ m: '1,5 yıl' }, ' canlı ortamda kullanıldı.'] },
      { when: 'Eki 2023', where: 'Efilli', role: 'Frontend geliştirici, yarı zamanlı', knot: 'iş teklifi', body: 'Staj bir iş teklifiyle bitti. Kurumsal siteler için React, Vue ve TypeScript ile çerez banner’ları; UnoCSS ile yeniden kullanılabilir bileşenler ve dokümantasyon hazırladım.', win: [{ m: 'Yaklaşık 100 banner' }, '; Türkiye’nin ilk 100 şirketinin birçoğu hâlâ kullanıyor.'] },
      {
        when: 'Şub 2024', where: 'Efilli', role: 'Full-stack geliştirici', knot: 'terfi',
        body: 'Şirket en hızlı büyüme dönemindeydi; ekibimiz bu büyüme için birden çok kez ödüllendirildi. Ürün sahibi olmaya burada başladım.',
        items: [
          { title: 'Erişilebilirlik Platformu, sıfırdan bire', body: 'Avrupa Erişilebilirlik Yasası öncesinde planı hazırlayıp sundum; yeni bir Efilli ürünü oldu. Geliştirme sorumluluğu bendeydi: backend’i yazdım, frontend planlamasını kıdemli bir geliştiriciyle yürüttüm, DevOps kurulumunu (SSH, Docker, CI/CD, domain, SSL) sıfırdan bire uçtan uca yürüttüm ve ürünü başarıyla canlıya aldım.', win: [{ m: '3 müşteriye satıldı' }, ', ürün daha kapalı betadayken.'], beam: true },
          { title: 'AI destekli çerez veri sistemi', body: 'Müşteri sitelerini, hata sonrası kendini toparlayan zamanlanmış Puppeteer ve Redis işleriyle tarıyor; her çerezi kaydetmeden önce AI API’leriyle doğruluyor.', win: [{ m: '1.000+ doğrulanmış kayıt' }, ' Efilli’nin canlı veritabanında.'] },
          { title: 'Mobil onay test ortamı', body: 'Efilli’nin mobil ürününü test etmek için React Native ile sıfırdan kurdum.', win: [{ m: 'Satış aracına dönüştü' }, ': adaylar kendi erişimlerini aldı, satış ekibi canlı toplantılarda kullandı.'] },
          { title: 'Kurumsal toplantılar', body: 'Mühendislik ekipleriyle teknik satış ve entegrasyon toplantılarını yönettim; kurulum sonrası çıkabilecek entegrasyon ve SEO sorunlarını çözdüm.', win: [{ m: 'Türkiye’nin en büyük şirketleri' }, ' masanın karşı tarafındaydı.'] }
        ]
      },
      { when: 'Haz 2024', where: 'Bilecik', role: 'Mezuniyet', body: 'Bilgisayar Mühendisliği lisansı, GANO 3.22; tam zamanlı çalışırken bitirdim.', win: [{ m: 'Diploma tamam' }, ', iş de yerinde.'] },
      { when: 'Ara 2025', where: 'Umutvadi', role: 'Blogu kapattım', body: 'Altı yıl ve 2M+ ziyaretçiden sonra Umutvadi bir hobiyi aşmıştı. Sıradaki şeye yer açmak için kapattım.' }
    ]
  },
  move: {
    title: 'İp kopmadı. Kurdele bağlandı.',
    from: { when: 'Mart 2026', where: 'İzmir, Türkiye', text: 'Kariyerimde yeni bir yol çizmeye karar verdim. Bu kez toplantıyı bir müşteriyle değil, Efilli ile yaptım. Her şey güzeldi, ama o yolu Japonya’da çizmeye karar verdim ve istifa ettim.' },
    to: { when: 'Nisan 2026', where: 'Tokyo, 日本', text: 'Japonya’ya taşındım ve ISI Dil Okulu’nda Japonca eğitimine başladım.' },
    bow: 'bilerek atılmış yeni bir düğüm'
  },
  japan: {
    gloss: 'Japonya’da, üretmek.',
    body: 'Takadanobaba’daki ISI’da Japonca öğreniyorum, şu an N3 seviyesindeyim. Etrafımdaki insanlar için üretiyorum: Türkçe konuşanlar için bir Japonca kursu, burada iş arayan yabancılar için bir özgeçmiş aracı, yalnız çalışmak istemeyenler için bir ders çalışma oyunu.'
  },
  products: {
    title: [{ m: 'Tek temel' }, ', üstünde ürünler'],
    sub: 'rei-kit, npm’deki açık kaynak Vue tasarım sistemim. “rei-kit üzerinde” etiketli her şey onun üstünde çalışıyor.',
    onRei: 'rei-kit üzerinde',
    ai: 'AI ürünü',
    open: 'Aç',
    beta: 'Beta',
    source: 'Kaynak',
    menu: { boncuk: 'Ekran ve ses kaydedici', vokalit: 'Sesten üç boyutlu biçim', hibi: 'Alışkanlık ve ruh hâli takibi', 'rei-kit': 'Vue tasarım sistemi', 'nihongo-grammar': 'Japonca öğrenme uygulaması', kakei: 'Gelir ve gider defteri' },
    all: 'Tüm ürünler',
    live: {
      'rei-kit': { tag: 'Tasarım sistemi', home: 'rei-kit.vercel.app', line: 'Tek özniteliği değiştir, bütün yüzeyler uysun.', facts: ['123 bileşen', '4 malzeme', '10 palet'], visit: 'rei-kit’e git' },
      boncuk: { tag: 'Ürün', home: 'boncuk.ramazandogna.com', line: 'Tek dokunuş, kayıtta.', facts: ['Ekran', 'Ses', 'Render', 'v0.2'], visit: 'Boncuk’a git' },
      vokalit: { tag: 'Araştırma ve sanat', home: 'vokalit.ramazandogna.com', line: 'Ses geçer. Biçimi kalır.', facts: ['Süre', 'Frekans', 'Şiddet', 'Rust'], visit: 'Vokalit’e git' },
      hibi: { tag: 'Uygulama', home: 'hibi-habit.vercel.app', line: 'Günler geçer. Hibi’de kalır.', facts: ['Kazan', 'Bırak', 'Puanla', 'Ücretsiz'], visit: 'Hibi’ye git' },
      'nihongo-grammar': { tag: 'Uygulama', home: 'reinihongo.vercel.app', line: 'On dakika, bir bölüm. Gerisi gelir.', facts: ['Gramer', 'Kanji', 'JLPT N5–N3'], visit: 'reinihongo’yu aç' },
      kakei: { tag: 'Uygulama', home: 'kakei-money.vercel.app', line: '¥10.000 →\u00a0¥8.000. %20\u00a0daha\u00a0az.', facts: ['Gelir', 'Gider', 'Her ay', 'Ücretsiz'], visit: 'Kakei’ye git' }
    },
    blurbs: {
      'rei-kit': '123 erişilebilir Vue 3 bileşeni. Bir öznitelik malzemeyi, diğeri paleti değiştiriyor; her palet WCAG AA’dan geçiyor. npm’de yayında.',
      boncuk: 'Ekranın tepesinden cam bir göz gibi sarkan ekran ve ses kaydedici. Koca videoları da küçültür. Mac ve Windows için, açık kaynak, Rust ve Tauri; v0.2 yayında.',
      vokalit: 'Bir sesin süresini, frekansını ve şiddetini ölçer, üç boyutlu tek bir biçimde toplar; düzenlenir, çevrilir, basılır. Prof. Dr. Yusuf Kemal Kemaloğlu’nun ses heykeli araştırmasına dayanır. Rust motoru tarayıcıda çalışır.',
      hibi: 'Her gün bir kare, 365 kare senin yılın. Kazandığını, bıraktığını ve nasıl hissettiğini işaretle, yanına bir not bırak. Dört dil, günde iki bildirim, her ekranda; hepsi ücretsiz.',
      'nihongo-grammar': 'Her gün Japonca çalıştığım uygulama, JLPT N5’ten N3’e. Her kanjide furigana; yanlışı oturana kadar geri getiren testler.',
      kakei: 'Ne girdi, ne çıktı, yaz; ay sonunda Kakei geçen aya göre neyin değiştiğini söyler. Kira ve maaş bir kez yazılır. Beş para birimi, dört dil, her ekranda; hepsi ücretsiz.',
      kakehashi: 'Türkçe konuşanlar için, Japonya’daki bir okulun öğrettiği sırayla ilerleyen Japonca kursu: 86 gün, 2.205 sınav sorusu, erişim kontrolü Postgres’te.',
      ethicall: 'Teknik lider. Web formu, AI sohbet, e-posta, AI sesli hat ve WhatsApp üzerinden anonim etik ihlal bildirimi; KVKK ve AB direktifine uygun.',
      lugu: '10–16 yaş için İngilizce koçluk platformu; gerçek bir koç ve gerçek öğrencilerle kullanımda. Dersleri Claude hazırlıyor, koç onaylıyor.',
      'rirekisho-maker': 'Japonya’da iş arayan yabancılar için ücretsiz özgeçmiş aracı. On dil; önizleme gerçek PDF’in kendisi.',
      'around-the-table': 'İnsanların yan yana ders çalıştığı sıcak, çok oyunculu bir bina. Cloudflare Durable Objects üzerinde three.js; kapalı betada.',
      'around-the-table-site': 'Oyunun tanıtım sitesi; rei-kit üzerinde, İngilizce ve Türkçe.'
    },
    moreTitle: 'Diğer işler',
    more: {
      'interview-os': 'mülakat çalıştırıcı, 292 soru',
      'pixel-powerpoint': 'Japonca verdiğim piksel sanatlı sunum',
      'rakun-medya': 'ajans web sitesi',
      'sonic-sculpt': 'sesten heykele masaüstü stüdyo',
      'local-sales-system': 'restoranlar için çevrimdışı POS',
      'scrape-and-compare': 'fiyat tarama ve karşılaştırma',
      marketplace: 'ikinci el pazar yeri'
    }
  },
  langs: {
    title: 'Diller',
    sub: 'İp her dilin etrafında, o dilde gidebildiğim kadar dolanıyor.',
    items: [
      { name: 'Türkçe', level: 'Ana dil', note: 'Ana dilim.', turns: 4.5 },
      { name: 'English', level: 'Profesyonel çalışma seviyesi', note: 'İşte her gün: dokümanlar, code review, müşteri toplantıları.', turns: 2.5 },
      { name: '日本語', level: 'Günlük konuşma · N3 civarı', note: 'Nisan 2026’dan beri ISI’da tam zamanlı öğreniyorum. Henüz JLPT sertifikam yok.', turns: 1.08 }
    ]
  },
  skills: {
    title: 'Elimin altındaki araçlar',
    groups: [
      ['Frontend', 'TypeScript, React, Next.js, Vue 3, Nuxt, React Native'],
      ['Backend ve veri', 'Node.js, NestJS, Express, PostgreSQL, MongoDB, Redis, BullMQ'],
      ['Otomasyon ve AI', 'Puppeteer, Playwright, Chrome Extension API’leri, LLM API’leri'],
      ['Yayına alma', 'Docker, GitHub Actions, CI/CD, SSH ile Linux, SSL, SSR/SSG, SEO, WCAG']
    ]
  },
  contact: {
    title: [{ m: 'Bana ulaş' }],
    sub: 'Ne hakkında olduğunu seç. İlk satırları ben yazayım, gönderme işini mail uygulaman yapsın.',
    intents: { hire: ['Beni işe al', 'Japonya’da ya da uzaktan tam zamanlı rol'], project: ['Proje teklifi', 'freelance ya da sözleşmeli iş'], hello: ['Sadece merhaba', 'soru, fikir, Tokyo’da bir kahve'] },
    name: 'Adın',
    company: 'Şirket (isteğe bağlı)',
    message: 'Birkaç kelimeyle anlat',
    mailLang: 'Mail dili',
    send: 'Mail uygulamamda aç',
    copy: 'Adresi kopyala',
    copied: 'Kopyalandı'
  },
  footer: 'Elle çizildi: tek bir SVG ip, animasyon kütüphanesi yok.',
  close: 'Kapat',
  top: 'Başa dön',
  settings: 'Dil, tema ve CV',
  theme: { dark: 'Koyu tema', light: 'Açık tema' }
};

export const COPY = { en, tr };
export type Copy = typeof en;
export type Intent = keyof typeof en.contact.intents;

export const EMAIL = 'doganrmzn40@gmail.com';

// First lines of the mail, in the language the visitor picked.
export function draftMail(intent: Intent, lang: MailLang, f: { name: string; company: string; message: string }) {
  const name = f.name.trim(), company = f.company.trim(), msg = f.message.trim();
  const T = {
    en: {
      hire: ['Job opportunity' + (company ? ` at ${company}` : ''), `Hi Ramazan,\n\nI'm ${name || '…'}${company ? ` from ${company}` : ''}. We're hiring for a role I think you'd fit:\n\n${msg || '…'}\n\nCould we set up a call?\n\nBest,\n${name}`],
      project: ['Project offer' + (company ? ` from ${company}` : ''), `Hi Ramazan,\n\nI'm ${name || '…'}${company ? ` from ${company}` : ''}. I have a project I'd like your help with:\n\n${msg || '…'}\n\nTimeline:\nBudget:\n\nBest,\n${name}`],
      hello: ['Hello from your website', `Hi Ramazan,\n\n${msg || '…'}\n\n${name}`]
    },
    tr: {
      hire: ['İş fırsatı' + (company ? ` · ${company}` : ''), `Merhaba Ramazan,\n\nBen ${name || '…'}${company ? `, ${company}` : ''}. Sana uygun olduğunu düşündüğüm bir pozisyon için yazıyorum:\n\n${msg || '…'}\n\nBir görüşme ayarlayabilir miyiz?\n\nSevgiler,\n${name}`],
      project: ['Proje teklifi' + (company ? ` · ${company}` : ''), `Merhaba Ramazan,\n\nBen ${name || '…'}${company ? `, ${company}` : ''}. Yardımını almak istediğim bir proje var:\n\n${msg || '…'}\n\nZaman planı:\nBütçe:\n\nSevgiler,\n${name}`],
      hello: ['Sitenden merhaba', `Merhaba Ramazan,\n\n${msg || '…'}\n\n${name}`]
    },
    ja: {
      hire: ['採用のご相談' + (company ? `（${company}）` : ''), `ドガン様\n\n${company ? `${company}の` : ''}${name || '…'}と申します。ドガン様に合うと思われるポジションについてご連絡いたしました。\n\n${msg || '…'}\n\n一度お話しの機会をいただけますと幸いです。\nよろしくお願いいたします。\n\n${name}`],
      project: ['お仕事のご依頼' + (company ? `（${company}）` : ''), `ドガン様\n\n${company ? `${company}の` : ''}${name || '…'}と申します。次のプロジェクトについてご相談させてください。\n\n${msg || '…'}\n\n期間：\nご予算：\n\nよろしくお願いいたします。\n\n${name}`],
      hello: ['サイトを拝見しました', `ドガン様\n\n${msg || '…'}\n\n${name}`]
    }
  }[lang][intent];
  return `mailto:${EMAIL}?subject=${encodeURIComponent(T[0])}&body=${encodeURIComponent(T[1])}`;
}
