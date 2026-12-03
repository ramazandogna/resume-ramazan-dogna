import type { Translation } from './content';

export const tr: Translation = {
  about: [
    'TypeScript, React ve Node.js ekosistemlerinde 2 yılı aşkın profesyonel deneyime sahip, ürün odaklı bir Full-Stack Developer\'ım. Ölçeklenebilir mikroservisler ve offline-first uygulamalar tasarlama konusunda kanıtlanmış bir geçmişim var; Clean Code ve YAGNI ilkelerinin güçlü bir savunucusuyum.',
    'Frontend tarafında React, Vue ve Next.js konusunda uzmanlaştım; backend tarafında da NestJS, Node.js ve Redis ile aynı rahatlıkla çalışıyorum. Bu sayede full-stack, canlıya hazır ürünleri baştan sona tasarlayıp yayına alabiliyorum.',
    'Tokyo\'da Öğrenci Vizesi ile yaşıyorum (Mühendislik/Beşeri Bilimler çalışma vizesine geçiş için tüm koşulları sağlıyorum). Şu an yapay zekâ entegreli pipeline\'larla teknik sınırlarımı genişletiyor, bir yandan da Japoncamı aktif olarak geliştiriyorum.'
  ],
  experience: [
    {
      company: 'Efilli — büyük kurumsal müşteriler için onay yönetimi ve dijital uyumluluk',
      date: 'Şub 2024 - Mar 2026',
      title: 'Frontend Developer',
      responsibilities: [
        'React, Vue ve Next.js ekosistemlerinde TypeScript ile ölçeklenebilir web çözümleri geliştirdim; sürdürülebilir, canlıya hazır kod teslim ettim.',
        'Ürün gereksinimlerini sağlam ve yayına hazır özelliklere dönüştürmek için ekipler arası çalışma yürüttüm ve teknik liderlikle yakın iş birliği yaptım.',
        '"Otomatik Veri Kazıma Girişimi"ni yönettim: iş verisi toplamayı hızlandırmak için 1.000\'den fazla kaydı verimli biçimde işleyen otomatik bir pipeline (Node.js, Express, Puppeteer, MongoDB) tasarladım.',
        'Dijital ürünlerin tamamında kullanılan şirket çapında bir A11y (erişilebilirlik) uyumluluk platformu tasarlayıp entegre ettim; böylece küresel erişilebilirlik standartlarına uyum sağlandı ve kullanıcı kitlesi genişledi.',
        'Kod tabanını temiz ve yayına hazır tutmak için feature branch\'ler, pull request\'ler ve kod incelemeleriyle Agile/Scrum ortamında çalıştım.'
      ]
    },
    {
      company: 'Efilli',
      date: 'Eki 2023 - Şub 2024',
      title: 'Frontend Developer (Yarı Zamanlı)',
      responsibilities: [
        'Büyük kurumsal müşteriler için çerez onay bannerları hazırlayıp yayına aldım; birçok platformda sıkı uyumluluğu ve akıcı bir kullanıcı deneyimini sağladım.',
        'Vue, React, TypeScript ve UnoCSS ile ortak UI bileşenleri geliştirdim; frontend projeleri için kapsamlı dokümantasyon yazdım ve güncel tuttum.'
      ]
    },
    {
      company: 'Efilli',
      date: 'Ağu 2023 - Eyl 2023',
      title: 'Frontend Developer (Stajyer)',
      responsibilities: [
        'Şirket içindeki tekrarlayan tarayıcı işlerini otomatikleştirmek için Vue.js, TypeScript ve Chrome Extension API\'leriyle özel bir Chrome eklentisi geliştirdim.',
        'Gezinme ve olay takibi için tarayıcı otomasyon betikleri yazdım ve bunları işlevsel kullanıcı panellerine entegre ettim.'
      ]
    },
    {
      company: "SmartMole's",
      date: 'Tem 2023 - Ağu 2023',
      title: 'Frontend Developer (Stajyer)',
      responsibilities: ['Şirketin projelerinin frontend\'ini React, Material UI ve REST API\'lerle geliştirdim.']
    },
    {
      company: 'Umutvadi — yüksek trafikli bir web platformu için dijital varlık ve içerik stratejisi',
      date: 'Ara 2019 - Ara 2024',
      title: 'Web İçerik Yöneticisi',
      responsibilities: [
        'Platformun kuruluşundan itibaren genel tasarımını, içerik stratejisini ve SEO optimizasyonunu yönettim.',
        'Organik etkileşimi büyütmek için sayfa içi ve sayfa dışı SEO stratejileri uyguladım.',
        'SEO açısından yoğun biçimde optimize edilmiş 120\'den fazla makale hazırlayıp yayımladım; bu makaleler 2 milyonu aşkın tekil ziyaretçi çekti.'
      ]
    }
  ],
  projects: {
    'rei-kit': {
      title: 'rei-kit — Vue 3 Tasarım Sistemi ve Ortak Çalışma Katmanı',
      description:
        '零 — "tek kit, her görünüm": Hibi\'den çıkarılan ortak katman olarak başlayan, erişilebilir 106 Vue 3 ve Tailwind 4 bileşeni. Görünüm, malzeme için tek bir öznitelikle (quiet, glass, brutal, soft), palet için bir başkasıyla (her biri WCAG AA\'ya göre denetlenmiş on palet) değiştirilir; böylece tüm bileşenler uyum sağlar ve hiçbiri markanızı bilmez. Composable\'lar, bir hareket (motion) giriş noktası, RTL ve SSR desteği ve genel bir i18n çalışma katmanıyla gelir; Supabase kendi giriş noktasının arkasındadır, yani onu kullanmayan uygulamalar hiç indirmez. npm\'e provenance ile yayımlanır ve herhangi bir sürüm çıkmadan önce gerçek bir tüketici uygulamanın kontrollerini çalıştıran bir release job\'u tarafından korunur.',
      linkText: 'Siteyi aç',
      demoText: 'Beta sürümünü dene'
    },
    kakehashi: {
      title: 'Kakehashi — Türkçe Konuşanlar için Japonca Kursu',
      description:
        '架け橋 ("köprü") — Japonya\'daki bir dil okulunun gerçekte izlediği sırayı takip eden bir Japonca kursu: önce günün kanji\'leri, sonra bu kanji\'lerle yazılan kelimeler, ardından bu kelimelerden kurulan dilbilgisi ve en sonunda hepsini kapsayan bir sınav. Kana, N5 ve N4 boyunca 86 gün; 414 karakter, 1.362 kelime, 103 dilbilgisi konusu ve 2.205 sınav sorusu. Kelimeler eşit dağıtılmaz — bir kelime, içindeki tüm karakterlerin öğretildiği güne yerleştirilir; böylece alfabe kursunun ikinci gününde bile okunabilen kelimeler çıkar, sadece tanınanlar değil. Erişim istemcide değil veritabanında zorlanır: henüz ulaşmadığınız bir gün hiç satır döndürmez, sınav cevaplarında satır düzeyinde güvenlik (RLS) açıktır ve okuma politikası yoktur, yetkiler de en az ayrıcalık ilkesine göre kısılmıştır (CI\'da 55 RLS doğrulaması çalışır).',
      linkText: 'Uygulamayı aç'
    },
    hibi: {
      title: 'Hibi — Alışkanlık ve Ruh Hâli Takipçisi (PWA)',
      description:
        'ひび ("günler") — üç tür alışkanlık (edinme, bırakma ve 1–5 ölçeği) etrafında kurulmuş bir alışkanlık ve ruh hâli takipçisi; her işaretin yanına not eklenebilir ve yıl 365 kareli bir ısı haritası olarak okunur. Vue 3 ve Supabase (Postgres + RLS) üzerinde, kurulabilir ve çevrimdışı çalışabilen, dört dilli bir PWA. Sabah ve akşam Web Push hatırlatmaları, Edge Function\'ı çağıran zamanlanmış bir Postgres işiyle gönderilir; böylece tüm sekmeler kapalıyken bile ulaşır.',
      linkText: 'GitHub\'da incele',
      demoText: 'Uygulamayı aç'
    },
    kakei: {
      title: 'Kakei — Kişisel Finans Takipçisi (PWA)',
      description:
        '家計 ("hane hesabı") — ay sonu hesabının ürünün kendisi olduğu bir para takipçisi: kasada bir kayıt beş saniyeden kısa sürer ve Ay ekranı önemli cümleyi yazar ("Konbini · ¥10,000 → ¥8,000 · %20 daha az"). Vue 3 ve satır düzeyinde güvenlikli (RLS) Supabase üzerinde Ay, Defter, Analiz ve Profil ekranları; ayrıca sabit aylık kayıtlar, beş para birimi ve maaş gününden bütçe yapanlar için ayarlanabilir ay başlangıç günü.',
      linkText: 'GitHub\'da incele',
      demoText: 'Uygulamayı aç'
    },
    'scrape-and-compare': {
      title: 'Scrape & Compare — Yapay Zekâ Destekli İş Eşleştirme Motoru',
      description:
        'İş ilanı sitelerini tarayıp her ilanı Google Gemini ile bir aday profiline göre 0–100 arasında puanlayan, otomatik ve yapay zekâ odaklı bir platform. Kazıma ve yapay zekâ puanlama gruplarını yönetmek için BullMQ ve Redis ile asenkron bir arka plan işleme mikroservisi geliştirdim; bot tespitini aşmak için uyarlanabilir backoff ve dinamik sayfalama ekledim (her çalıştırmada 50\'den fazla ilan).',
      linkText: 'GitHub\'da incele'
    },
    'local-sales-system': {
      title: 'Local Sales System — Offline-First POS ve Dijital Sipariş',
      description:
        'Yerel Japon restoranları için offline-first bir Satış Noktası (POS) ve dijital sipariş sistemi — misafirler masadaki QR ile sipariş verir, personel ise canlı bir panelden salonu yönetir; hepsi bulut gerektirmeden restoran LAN\'ı üzerinde çalışır. Electron masaüstü uygulaması veya tek bir Docker imajı olarak dağıtılabilen bir monorepo tasarladım; Socket.IO ile gerçek zamanlı çift yönlü senkronizasyon ve Ed25519 imzalı, makineye bağlı bir çevrimdışı lisanslama sistemi içeriyor.',
      linkText: 'GitHub\'da incele'
    },
    marketplace: {
      title: 'Japon C2C İkinci El Pazaryeri',
      description:
        'Japoncayı öncelikli alan, bireyden bireye bir pazaryeri (Mercari\'den ilham alındı); her ilan dört dilde hızlı, sunucuda render edilen ve yapılandırılmış veri açısından zengin bir sayfa. Teknik SEO, i18n yönlendirme ve sayfa hızına odaklanır; Cloudflare R2 + ThumbHash üzerinde bir medya hattı ve PostgreSQL tam metin araması içerir. Tüm yığın Docker Compose ile tek bir VPS üzerinde çalışır.',
      linkText: 'GitHub\'da incele'
    },
    'interview-prep': {
      title: 'Full-Stack Mülakat Hazırlık Oyun Alanı',
      description:
        'Yedi küçük ama gerçek projeden oluşan, her satırı okuyarak öğrenilen bir oyun alanı — HTML/a11y, JavaScript çekirdeği, Vue, React 19, Next.js 15, Node/Express ve NestJS. Açık olmayan her satırın yanında ödünleşim (trade-off) ve arkasındaki mülakat sorusu yorum olarak yer alır. Üst düzey full-stack mülakat hazırlığı için bir kaynak olarak hazırladım.',
      linkText: 'GitHub\'da incele'
    },
    'nihongo-grammar': {
      title: 'Nihongo — Japonca Çalışma Sitesi (JLPT N5–N3)',
      description:
        'Her gün Japonca çalışmak için kullandığım site — ders için, iş yeri Japoncası için ve JLPT N5\'ten N3\'e kadar. Her sayfa önceden render edilir, her kanji üzerinde furigana açılıp kapatılabilir, çeviriler dokunulana kadar gizli kalır (önce okursunuz, sonra kontrol edersiniz); testler bir soruyu iki kez doğru yanıtlanana kadar tekrar getirir, kaldığınız yerden devam eder ve skor geçmişini tutar.',
      linkText: 'Siteyi aç',
      demoText: 'GitHub\'da incele'
    },
    lugu: {
      title: 'Lugu — Özel İngilizce Koçluk Platformu',
      description:
        '10–16 yaş arası öğrenciler için, gerçek öğrencileri olan tek bir koçun yürüttüğü bir İngilizce platformu. Her öğrenci, yalnızca kendisine atanmış bir müfredat üzerinden kısa derslerle ilerler; koç öğrencileri, içeriği, analitiği ve sınav takibini yönetir, Claude ise materyalleri taslak olarak hazırlar ve bunları hiçbir öğrenci görmeden önce koç onaylar. İlk tablodan itibaren reşit olmayanlar düşünülerek tasarlandı: herkese açık kayıt yok, her tabloda satır düzeyinde güvenlik (RLS), yapay zekâ istemlerinde öğrenci adı yok ve bir silme iş akışı var. Dersler sunucuda notlandırılır; bir soru, yanlıştan sonra iki doğru cevap verildiğinde öğrenilmiş sayılır; XP asla düşmez ve liderlik tablosu yoktur — utandırmadan motivasyon.',
      linkText: 'Uygulamayı aç',
      demoText: 'GitHub\'da incele'
    },
    'around-the-table': {
      title: 'Around the Table — Çok Oyunculu Çalışma Oyunu',
      description:
        '"Yalnız çalışma. Bir yer edin." — tarayıcıda, insanların sessiz bir kütüphanede yan yana çalıştığı (body doubling: kamera yok, ses yok, sadece varlık), molalarını sohbetli bir sigara odasında verdiği ve yavaş yavaş arkadaş olduğu, sıcacık izometrik bir bina. Her odanın kendi kuralları var: kütüphane şapkaları ve efektleri gizler ve 50 karakterlik sohbeti hız sınırına tabi tutar; 3, 5 veya 9 kişilik özel odalar ise asansörden açılır. Başkalarının görebildiği Pomodoro ve odak oturumları, dart ve hızlı oyunlar, evcil hayvanlar, kendi saatine göre gece ve gündüz, bir de İngilizce ve Türkçe küfür filtresi. React menüleriyle three.js dünyası; Cloudflare Workers ve Durable Objects üzerinde çalışıyor — çünkü oyunun, sunucusuz fonksiyonların taşıyamayacağı kalıcı WebSocket\'lere ihtiyacı var — Google ile giriş (OAuth 2.0 + PKCE) var ve hepsi ücretsiz katmanlarda. Şu an kapalı beta aşamasında.',
      linkText: 'Oyunu oyna',
      demoText: 'GitHub\'da incele'
    },
    'around-the-table-site': {
      title: 'Around the Table — Tanıtım Sitesi',
      description:
        'Oyunun vitrini, ayrı bir ürün olarak tasarlandı: rei-kit üzerine kurulu, sıcak ve piksel tadında bir Vue sitesi. Fikri tek cümleyle anlatıyor ("Yalnız çalışma."), ziyaretçiyi gerçek oyun sahneleriyle odalar, evcil hayvanlar ve özellikler arasında gezdiriyor, öneri topluyor ve insanları davetli kapalı betaya yönlendiriyor — İngilizce ve Türkçe, isteğe bağlı ortam sesiyle.',
      linkText: 'Siteyi ziyaret et'
    },
    ethicall: {
      title: 'EthicAll — Yapay Zekâ Destekli Etik ve İhbar Platformu',
      description:
        'Bir arkadaşımın etik ve uyum şirketinin ürünü olan EthicAll\'ın teknik sorumlusu ve geliştiricisiyim. Kurumlar bu platformla anonim etik ihlal bildirimlerini alıyor ve her vakayı KVKK ile AB İhbarcı Direktifi\'ne (2019/1937) uygun şekilde tek panelden yönetiyor. Bildirim web formu, yapay zekâ sohbet asistanı, e-posta, yapay zekâ ses ajanının karşıladığı bir telefon hattı ya da WhatsApp üzerinden gelebiliyor; bildirimde bulunan kişi kimliğini açık etmeden 9 haneli bir takip koduyla süreci izliyor. Süper yöneticiden harici incelemeciye altı rol var, her API çağrısında yetkiler sunucuda yeniden kontrol ediliyor; 45 birim testinin yanında altı rolün hepsiyle her sayfayı ve API\'yi gezen uçtan uca bir test paketi bulunuyor.',
      linkText: 'ethicall.app\'i ziyaret et'
    },
    'rirekisho-maker': {
      title: 'Rirekisho Maker — Yabancılar için Japonca CV Oluşturucu',
      description:
        'Japonya\'da iş arayan yabancılar için ücretsiz bir araç: on dilden birinde kısa bir formu dolduruyorsun, doğru Japonca ile 履歴書 (üç stil), 職務経歴書 ve ön yazı (送付状) A4 vektör PDF olarak çıkıyor. Backend yok — veriler tarayıcıda, bir JSON dosyasında ya da kullanıcının kendi Google Drive uygulama klasöründe kalıyor. PDF, formun metnin sığıp sığmadığını kontrol ettiği aynı saf yerleşim fonksiyonlarıyla çiziliyor; yani ekranda sığan kâğıtta da sığıyor. Önizleme pdf.js ile çizilen gerçek PDF\'in kendisi; Japonca serif font JIS X 0208\'e göre alt kümeleniyor ve tembel yükleniyor. Bu sitenin Japonca sürümü de aynı formatı izliyor.',
      linkText: 'Uygulamayı aç',
      demoText: 'GitHub\'da incele'
    },
    'sonic-sculpt': {
      title: 'SonicSculpt — Sesten Heykele Masaüstü Stüdyo',
      description:
        'Sesi ölçülebilir bir 3B "ses haritasına", oradan da 3B yazıcıdan basılabilir nesnelere dönüştüren, üreticiler ve araştırmacılar için macOS ve Windows masaüstü stüdyosu. Tek bir ses haritası 3B görünümü ve tüm dışa aktarımları milimetre ölçüsünde besliyor; düzenlemeler tahribatsız ve geri alınabilir, katılar dışa aktarılmadan önce su geçirmezlik açısından doğrulanıyor, kalibrasyon seviyeleri dB SPL\'e eşliyor. STL, renkli 3MF, PLY, GLB, PNG ve 360° MP4 dışa aktarımı var; araştırma amaçlı nefes ve ses analizi varsayılan olarak kapalı. Aynı ürün disiplininin tarayıcı dışında da işlediğinin kanıtı.'
    },
    'rakun-medya': {
      title: 'Rakun Medya — Ajans Web Sitesi',
      description:
        'İzmir\'de bir reklam ve organizasyon ajansı olan Rakun Medya\'nın web sitesi — tabela, baskı, video, tasarım, web, DJ ve sosyal medya tek ekipte. Hız ve arama motorları için vite-ssg ile önceden render ediliyor; kritik CSS satır içine alınmış, yerel işletme için yapılandırılmış veri ise yalnızca doğrulanmış bilgileri içeriyor: uydurma adres, çalışma saati ya da puan yok.',
      linkText: 'Siteyi ziyaret et'
    },
    'interview-os': {
      title: 'Interview OS — Mühendislik Mülakat Antrenörü',
      description:
        'Tokyo\'da ve yurt dışında full-stack mülakatlara hazırlanmak için kullandığım, offline-first bir uygulama: dört aşamada 20 parkurda 292 soru. Önce kendiniz denersiniz, sonra ipuçlarını tek tek açarsınız, ardından örnek cevabı görürsünüz; aralıklı tekrar (Again / Hard / Good / Easy) bir sorunun ne zaman geri geleceğine karar verir. İlerleme IndexedDB\'de tutulur; isteğe bağlı bir senkronizasyon kodu PBKDF2 ile bir AES-GCM anahtarı türetir, böylece cihazdan çıkan tek yedek şifrelidir.',
      linkText: 'Uygulamayı aç',
      demoText: 'GitHub\'da incele'
    },
    'pixel-powerpoint': {
      title: 'HENNGE in Pixels — Japonca Sınıf Sunumu',
      description:
        'JLPT N4 sınıfına Japonca olarak sunulan, HENNGE K.K. hakkında yedi dakikalık bir şirket sunumu. Birbirine bağlı üç görünüm: projektörde adım adım açılan 16 slaytlık bir piksel sanatı sunumu, sınıf arkadaşlarının QR koddan açtığı bir kelime sayfası (anlamlar İngilizce, Çince, Nepalce ve Türkçe; slaytlarla eşleşecek şekilde numaralı) ve konuşma metni. Her kanji üzerinde furigana, bitmap\'lerden SVG olarak çizilmiş piksel sanatı ve notlarıyla birlikte bir PowerPoint sürümü.',
      linkText: 'Sunumu aç',
      demoText: 'GitHub\'da incele'
    }
  },
  education: {
    title: 'Eğitim ve Diller',
    items: [
      'ISI Japanese Language School – Dil Sertifikası, Japon Dili ve Kültürü (Mar 2026 - Mar 2028): günlük konuşma Japoncasına ve profesyonel iş Japoncasına odaklanan yoğun program.',
      'Bilecik Şeyh Edebali Üniversitesi – Bilgisayar Bilimleri Lisans (2019 - 2024) - GANO: 3.22/4.00',
      'Diller: Türkçe (Ana dil), İngilizce (Profesyonel çalışma düzeyi), Japonca (N4 düzeyi, henüz JLPT sertifikası yok — Aralık 2026\'da JLPT N3 sınavına giriyorum)',
      'Tam zamanlı ofis, hibrit veya uzaktan mühendislik pozisyonları için uygunum — Tokyo, Japonya\'da yaşıyorum.'
    ]
  }
};
