import type { Tongue } from './copy';

export type Paper = 'privacy' | 'terms';
type Written = {
  path: string; name: string; title: string; about: string; head: [string, string]; lead: string;
  /** The three things to know, for people who read no further. */
  short: [string, string][];
  table?: { title: string; heads: [string, string, string]; rows: [string, string, string][]; after: string };
  parts: [string, string[]][];
};

/** The day on which the words below last changed. */
export const CHANGED = '2026-12-27';

/** Both papers are written in Turkish and in English. Other languages lead to the English ones. */
export const NAMES: Record<Tongue, Record<Paper, string>> = {
  tr: { privacy: 'Gizlilik ve güvenlik', terms: 'Kullanım koşulları' }, en: { privacy: 'Privacy and security', terms: 'Terms of use' },
  de: { privacy: 'Datenschutz und Sicherheit', terms: 'Nutzungsbedingungen' }, es: { privacy: 'Privacidad y seguridad', terms: 'Condiciones de uso' },
  fr: { privacy: 'Confidentialité et sécurité', terms: 'Conditions d’utilisation' }, pt: { privacy: 'Privacidade e segurança', terms: 'Termos de uso' },
  ru: { privacy: 'Конфиденциальность и безопасность', terms: 'Условия использования' }, ar: { privacy: 'الخصوصية والأمان', terms: 'شروط الاستخدام' },
  hi: { privacy: 'गोपनीयता और सुरक्षा', terms: 'उपयोग की शर्तें' }, zh: { privacy: '隐私与安全', terms: '使用条款' },
  ja: { privacy: 'プライバシーとセキュリティ', terms: '利用規約' }, ko: { privacy: '개인정보와 보안', terms: '이용 약관' },
};
const PATHS: Record<'tr' | 'en', Record<Paper, string>> = {
  tr: { privacy: '/tr/gizlilik/', terms: '/tr/kosullar/' }, en: { privacy: '/privacy/', terms: '/terms/' },
};
export const paperOf = (lang: Tongue, paper: Paper) => PATHS[lang === 'tr' ? 'tr' : 'en'][paper];

export const PAPERS: Record<'tr' | 'en', Record<Paper, Written>> = {
  tr: {
    privacy: {
      path: PATHS.tr.privacy, name: NAMES.tr.privacy, title: 'Boncuk gizlilik ve güvenlik: ne gönderilir, ne gönderilmez', about: 'Boncuk kim olduğunuzu bilmez. Kayıtlarınız bilgisayarınızda kalır. Günde bir kez isimsiz bir sayım yapılır: ülke, sürüm ve sistem.',
      head: ['Göz sizde.', 'Bizde değil.'], lead: 'Boncuk kim olduğunuzu bilmez ve bilmek istemez. Kayıtlarınız bilgisayarınızda kalır. Yalnız kaç kişinin, hangi ülkelerde kullandığını isimsiz sayarız.',
      short: [
        ['Kayıtlarınız sizde kalır', 'Ekran, ses, kamera, altyazı ve pano geçmişi bilgisayarınızdan çıkmaz. Hesap ve bulut yok.'],
        ['Sayım isimsizdir', 'Ad, e-posta, cihaz numarası ya da size ait başka bir işaret gönderilmez. Yalnız toplamlar saklanır.'],
        ['Satılacak bir şey yok', 'Reklam ve izleyici yok. Bilgi satmayız. Topladığımız sayıları herkes görür.'],
      ],
      table: {
        title: 'Bilgisayarınızdan ne çıkar?', heads: ['Ne zaman', 'Ne gider', 'Neden, ne kadar kalır'],
        rows: [
          ['Günde bir kez, sayım', 'Ülke, Boncuk’un sürümü, sistemin türü (örneğin Mac, Apple silikon) ve son sayımdan bu yana geçen gün', 'İstatistik. Hemen toplama eklenir, tek tek saklanmaz. Günlük toplamlar 400 gün, genel toplamlar Boncuk yaşadıkça kalır.'],
          ['Günde bir kez, güncelleme ve duyuru', 'GitHub’dan iki küçük dosya istenir. GitHub’a ulaşılamazsa güncelleme bu siteden sorulur', 'Sizi güvenli ve güncel tutmak. Duyuruları Ayarlar, Duyurular’den kapatabilirsiniz.'],
          ['Siteden indirirken', 'Mac mi, Windows mu', 'İndirme sayısı. Yalnız toplama eklenir.'],
        ],
        after: 'Ülke, konumunuzdan değil bilgisayarınızın saat dilimi ve bölge ayarından anlaşılır.',
      },
      parts: [
        ['IP adresi', ['İnternetteki her bağlantı gibi, bu bağlantılar da karşı tarafa IP adresinizi gösterir. Sayımda onu saklamayız. Aynı adresin sayıları bozmasını önlemek için, geri çevrilemeyecek biçimde karıştırılmış bir parçası bir günlüğüne tutulur. Ertesi günün ilk sayımında silinir.', 'Siteyi barındıran firma, güvenlik için kendi erişim kayıtlarını tutabilir. GitHub’a giden isteklerde GitHub’ın kendi gizlilik kuralları geçerlidir; GitHub’ın sunucuları ABD’de ve başka ülkelerde olabilir.']],
        ['Neden kapatma düğmesi yok?', ['Sayım, Boncuk’un kaç kişiye ulaştığını görmemizin tek yolu ve içinde sizi gösteren bir şey yok. Otomatik güncellemeyi ise Ayarlar, Hakkında bölümünden kapatabilirsiniz.', 'Ağa çıkmasını hiç istemiyorsanız güvenlik duvarınızla engelleyebilirsiniz. Kayıt, küçültme ve pano aynen çalışır.']],
        ['İzinler', ['Boncuk ekranı, mikrofonu ve kamerayı yalnız siz kayda başlayınca kullanır. Kayıt sürerken göz kırmızıdır. İzinleri sistem ayarlarından istediğiniz an geri alabilirsiniz.', 'Pano geçmişi kapalı gelir. Açarsanız kopyaladıklarınız yalnız bilgisayarınızda durur; parola yöneticilerinin gizli diye işaretledikleri saklanmaz.', 'Altyazı Mac’te, bilgisayarın içinde yazılır. macOS gerekirse dil dosyasını Apple’dan indirir.']],
        ['Güvenlik', ['Kodun tamamı açık; burada yazanı GitHub’da denetleyebilirsiniz. Her güncelleme, kurulmadan önce projenin imza anahtarıyla doğrulanır. İmzası tutmayan kurulmaz.', 'Boncuk henüz Apple ve Microsoft tarafından onaylı bir imza taşımıyor. İlk açılıştaki uyarı bundan. Yalnız bu siteden ya da GitHub sayfamızdan indirin.', 'Bir açık bulursanız herkese yazmadan önce GitHub’daki “Report a vulnerability” düğmesiyle bize bildirin.']],
        ['Bu site', ['Çerez ve izleyici yok. Seçtiğiniz dil, görünüm ve ses ayarı yalnız kendi tarayıcınızda durur.']],
        ['Haklarınız', ['Sayımdan sorumlu kişi, Boncuk’u yapan Ramazan Doğan’dır. IP adresinin kısa süre işlenmesi, sayıların doğru kalması ve sitenin korunması için meşru menfaate dayanır (KVKK madde 5/2-f, GDPR madde 6/1-f).', 'KVKK ve GDPR size bilgi alma, düzeltme, silme ve itiraz hakkı verir. Toplamların içinde kim olduğunuzu biz de bulamayız; bu yüzden gösterecek ya da silecek bir kaydınız olmaz. Yine de sorunuz varsa yazın. Ülkenizin veri koruma kurumuna başvurma hakkınız da saklıdır.']],
        ['Değişiklikler', ['Toplanan bir şey değişirse bu sayfa ve üstündeki tarih değişir. Eski hâlleri GitHub’dan sorabilirsiniz.']],
      ],
    },
    terms: {
      path: PATHS.tr.terms, name: NAMES.tr.terms, title: 'Boncuk kullanım koşulları', about: 'Boncuk ücretsiz ve MIT lisanslı. Kayıtlarınız sizin, sorumluluğu da sizde. Kısa ve düz sözlerle kullanım koşulları.',
      head: ['Alın, asın,', 'kullanın.'], lead: 'Boncuk ücretsizdir ve kodu açıktır. Kurduğunuzda aşağıdakileri kabul etmiş olursunuz.',
      short: [
        ['Ücretsiz', 'Evde de işte de. Filigran, süre sınırı ve hesap yok.'],
        ['Kayıt sizin', 'Boncuk’la yaptığınız her şey size aittir. Biz göremeyiz, bir hak da istemeyiz.'],
        ['İzin almak size düşer', 'Başkalarını kaydederken haber verin; birçok ülkede bu yasal zorunluluktur.'],
      ],
      parts: [
        ['Lisans', ['Boncuk MIT lisansıyla dağıtılır. Kullanabilir, kopyalayabilir, değiştirebilir ve dağıtabilirsiniz; lisans yazısını yanında tutmanız yeter. Bu sayfayla lisans çelişirse, kod için lisans geçerlidir.']],
        ['Ne kaydettiğiniz', ['Görüşmeleri, insanları ve telifli içerikleri kaydetmenin kuralları ülkeden ülkeye değişir. Gereken izinleri almak ve bu kurallara uymak size aittir.', 'Boncuk’u birini gizlice izlemek ya da dinlemek için kullanmayın.']],
        ['Güncellemeler', ['Boncuk yeni sürümleri, siz onu kullanmazken kendiliğinden kurar. Kayıt sürerken bunu yapmaz. İstemiyorsanız Ayarlar, Hakkında bölümünden kapatın. O zaman yeni sürüm panelin altında görünür, ne zaman kurulacağına siz karar verirsiniz.']],
        ['Garanti', ['Boncuk olduğu gibi sunulur. Kaydın kaybolmaması için çok uğraşıyoruz ama her bilgisayarda kusursuz çalışacağına söz veremeyiz. Önemli kayıtlarınızı yedekleyin ve ilk kez kullanıyorsanız önce kısa bir deneme yapın.', 'Yasaların izin verdiği ölçüde, kullanımdan doğan zararlardan sorumlu değiliz. Ülkenizin tüketiciye verdiği vazgeçilmez haklar aynen kalır.']],
        ['Adlar', ['Mac ve macOS, Apple’ın; Windows, Microsoft’un markasıdır. Boncuk bu şirketlerin ürünü değildir ve onlarla bağlı değildir.']],
        ['Değişiklikler', ['Koşullar değişirse bu sayfa ve üstündeki tarih değişir.']],
      ],
    },
  },
  en: {
    privacy: {
      path: PATHS.en.privacy, name: NAMES.en.privacy, title: 'Boncuk privacy and security: what is sent and what is not', about: 'Boncuk does not know who you are. Recordings stay on your computer. Once a day there is an anonymous count: country, version and system.',
      head: ['The eye is yours.', 'Not ours.'], lead: 'Boncuk does not know who you are and does not want to. Your recordings stay on your computer. We only count, without names, how many people use it and in which countries.',
      short: [
        ['Recordings stay with you', 'Screen, voice, camera, captions and clipboard history never leave your computer. There is no account and no cloud.'],
        ['The count has no names', 'No name, email, device number or any other mark of yours is sent. Only sums are kept.'],
        ['There is nothing to sell', 'No ads and no trackers. We sell no data. Everyone sees the numbers that we collect.'],
      ],
      table: {
        title: 'What leaves your computer?', heads: ['When', 'What is sent', 'Why, and for how long'],
        rows: [
          ['Once a day, the count', 'The country, the version of Boncuk, the kind of system (such as Mac, Apple silicon) and the days since the last count', 'Statistics. It is added to a sum at once and never kept on its own. Sums of a day stay for 400 days, overall sums as long as Boncuk lives.'],
          ['Once a day, updates and news', 'Two small files are asked for at GitHub. When GitHub cannot be reached, this site is asked for the update', 'Keeps you safe and up to date. News can be turned off in Settings, News.'],
          ['When you download here', 'Whether it is for Mac or for Windows', 'The number of downloads. It is only added to a sum.'],
        ],
        after: 'The country comes from the time zone and the region set on your computer, not from your location.',
      },
      parts: [
        ['IP address', ['Like everything on the internet, these connections show your IP address to the other side. We do not keep it with the count. So that one address cannot spoil the numbers, a scrambled piece that cannot be turned back is held for a day. The first count of the next day deletes it.', 'The company that hosts this site may keep access logs of its own for security. Requests to GitHub follow GitHub’s own privacy rules, and its servers may be in the United States and other countries.']],
        ['Why is there no switch?', ['The count is the only way for us to see how many people Boncuk reaches, and nothing in it points to you. Automatic updates can be turned off in Settings, About.', 'If you want no connection at all, you can block Boncuk in your firewall. Recording, shrinking and the clipboard work just the same.']],
        ['Permissions', ['Boncuk uses the screen, the microphone and the camera only when you start a recording. The eye is red while it records. You can take a permission back in the system settings at any time.', 'Clipboard history is off at first. If you turn it on, what you copy stays on your computer, and what a password manager marks as secret is not kept.', 'Captions are written on the Mac itself. When needed, macOS downloads the language file from Apple.']],
        ['Security', ['All of the code is open, so you can check on GitHub what is written here. Every update is checked against the project’s signing key before it is installed. If the signature does not fit, nothing is installed.', 'Boncuk does not yet carry a signature approved by Apple or Microsoft. That is why there is a warning at the first start. Download it only from this site or from our GitHub page.', 'If you find a hole, please use “Report a vulnerability” on GitHub before you write about it in public.']],
        ['This site', ['No cookies and no trackers. The language, look and sound that you choose stay in your own browser.']],
        ['Your rights', ['The person responsible for the count is Ramazan Doğan, who makes Boncuk. The IP address is handled for a short time on the basis of legitimate interest: keeping the numbers right and the site safe (GDPR article 6(1)(f), and article 5/2-f of the Turkish KVKK).', 'These laws give you the right to be informed, to correct, to delete and to object. We cannot find you in the sums either, so there is no record of yours to show or delete. If you have a question, write anyway. You can also complain to the data protection authority of your country.']],
        ['Changes', ['If anything that is collected changes, this page and the date at its top change too. You can ask for older versions on GitHub.']],
      ],
    },
    terms: {
      path: PATHS.en.terms, name: NAMES.en.terms, title: 'Boncuk terms of use', about: 'Boncuk is free and under the MIT licence. Your recordings are yours, and so is the responsibility for them. The terms in short, plain words.',
      head: ['Take it, hang it,', 'use it.'], lead: 'Boncuk is free and its code is open. By installing it you accept what follows.',
      short: [
        ['Free', 'At home and at work. No watermark, no time limit, no account.'],
        ['The recording is yours', 'Everything you make with Boncuk belongs to you. We cannot see it, and we claim no right to it.'],
        ['Asking is up to you', 'Tell people when you record them. In many countries the law requires it.'],
      ],
      parts: [
        ['Licence', ['Boncuk comes under the MIT licence. You may use, copy, change and share it, as long as the licence text stays with it. Where this page and the licence disagree, the licence counts for the code.']],
        ['What you record', ['The rules for recording calls, people and protected works differ from country to country. Getting the permissions you need and following those rules is up to you.', 'Do not use Boncuk to watch or listen to anyone in secret.']],
        ['Updates', ['Boncuk installs new versions by itself while you are not using it, and never during a recording. If you do not want that, turn it off in Settings, About. The panel then shows a new version, and you decide when it is installed.']],
        ['Warranty', ['Boncuk is offered as it is. We work hard so that no recording is lost, but we cannot promise that it runs perfectly on every computer. Back up what matters, and make a short test before your first real recording.', 'As far as the law allows, we are not liable for damage that comes from using it. The rights that your country gives consumers, and that cannot be waived, stay as they are.']],
        ['Names', ['Mac and macOS are trademarks of Apple, and Windows is a trademark of Microsoft. Boncuk is not a product of these companies and has no ties to them.']],
        ['Changes', ['If the terms change, this page and the date at its top change too.']],
      ],
    },
  },
};
