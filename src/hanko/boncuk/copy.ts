// All words on the Boncuk page. The other languages are in `words`, with the same keys.
import { ar } from './words/ar';
import { de } from './words/de';
import { es } from './words/es';
import { fr } from './words/fr';
import { hi } from './words/hi';
import { ja } from './words/ja';
import { ko } from './words/ko';
import { pt } from './words/pt';
import { ru } from './words/ru';
import { zh } from './words/zh';

const en = {
  nav: { tour: 'Tour', features: 'Features', safe: 'Privacy', faq: 'Questions' },
  download: 'Install',
  back: 'To the site of Ramazan Doğan, who makes Boncuk',
  up: 'Back to the top',
  theme: { light: 'Light', dark: 'Dark' },
  sound: { on: 'Turn the sounds on', off: 'Turn the sounds off' },
  kicker: 'Free and open source · for Mac and Windows',
  title: ['One click.', 'Consider it done.'],
  lead: 'Boncuk is a tiny glass eye that hangs from the top of your screen. Click it, and it records your screen or your voice, shrinks huge videos, and keeps everything you copy.',
  meet: 'Meet the bead',
  toInstall: 'Take me to the install steps',
  jobs: [['Records the screen', 'All of it, a window or an area'], ['Records your voice', 'And lets you say one part again'], ['Makes files small', 'You name the size, it gets there'], ['Remembers what you copy', 'One key brings it back']],
  hint: 'Come near, it likes company.',
  deskTitle: ['Hang it', 'where you like it.'],
  deskSub: 'On the Mac from the notch, on the left or on the right. On Windows from the top of the screen. Or hide it, and only its icon stays. Click the bead to see the panel.',
  desk: { left: 'Left', notch: 'Notch', right: 'Right', hidden: 'Hidden', place: 'Where the bead hangs', size: 'Size', small: 'Small', normal: 'Normal', large: 'Large' },
  tourTitle: 'The eye is the record button',
  tourSub: 'No project, no scene, no export window. You look at it, you click it, you are recording.',
  film: 'Watch the film',
  scenes: [
    { shot: 'screen', tab: 'Screen', title: 'Point at what you want', body: 'Click a window to record it, or the desktop for the whole display. Drag for an area. Microphone, computer sound and camera are one key each.' },
    { shot: 'count', tab: '3, 2, 1', title: 'Three, two, one', body: 'The bead counts down in its own eye before anything is recorded. Changed your mind? Esc.' },
    { shot: 'voice', tab: 'Voice', title: 'Say only that part again', body: 'Select the sentence that went wrong and say it again, longer or shorter. The raw take never changes, so undo always works.' },
    { shot: 'render', tab: 'Render', title: 'Drop a giant, take home a feather', body: 'Any video or sound, also one from your phone. Name a size, or choose the resolution, H.265 or H.264, frames and sound yourself. The original stays as it is.' },
    { shot: 'clips', tab: 'Clipboard', title: 'Everything you copied', body: 'One key in any app opens it in the middle of the screen. Search, choose with the arrows, or drag it straight into a folder or a text.' }
  ],
  whyTitle: ['Recording a minute', 'should not take ten.'],
  whySub: 'Big apps ask you to learn them first. Before the first second is recorded, you have already done all of this.',
  steps: ['Wait for the app to load', 'Create a project', 'Set up a scene', 'Add sources', 'Pick an encoder', 'Record', 'Trim the bad take', 'Export', 'Find the file', 'Make it smaller', 'Now share it'],
  whyEnd: ['With Boncuk,', 'one click.'],
  whyNote: 'It is ready to paste the moment you stop.',
  featuresTitle: 'Small as a bead. Busy as a drawer full of apps.',
  featuresSub: 'Recorder, voice booth, clipboard, captions and video shrinker, all in one icon.',
  cards: {
    fps: ['Smooth as your display', 'Up to 120 frames a second. Your microphone and the computer’s sound stay on separate tracks.'],
    voice: ['A clean voice, without an editor', 'Noise goes away, levels are set for YouTube or narration, and a slip of the tongue is said again in place.'],
    clips: ['The clipboard remembers', 'Text, pictures and files. Take one and drop it where it belongs.'],
    captions: ['Speech becomes text', 'Captions in Turkish, English and Japanese, written on your own Mac. Needs macOS 26.'],
    captionLine: 'and that is how it hangs there',
    shrink: ['Smaller, not worse', 'It compares the result with the original before it calls it the same. Or name a size: one minute of ProRes went from 11.7 GB to 9.6 MB.'],
    levels: ['Looks the same', 'Very close', 'For sharing'],
    camera: ['You, in the corner', 'Camera and picture snap to nine places while you record.']
  },
  size: 'to download',
  appSize: 'the whole app, on disk',
  rustTag: 'and Tauri 2',
  rustTitle: ['Written in Rust.', 'Light as glass.'],
  rustSub: 'Many desktop apps bring a whole browser with them. Boncuk brings one small program, and leaves the rest to macOS or Windows, which are already good at it.',
  nums: [['0', '%', 'of the processor while it hangs there'], ['120', ' fps', 'on a display that can show them'], ['1', ' s', 'is the most a crash cost in our tests']],
  rust: [
    ['One small engine', 'Recording, sound cleaning, clipboard and files are one Rust program. Many mistakes that crash other apps are stopped before it is even built.'],
    ['No browser inside', 'Tauri shows the panel with the web view that the system already has. That view opens only when you open the panel.'],
    ['The system’s own recorder', 'ScreenCaptureKit (Windows: Graphics Capture) takes the picture and the video chip encodes it. No ffmpeg, nothing to install next to it.']
  ],
  rustNote: 'Measured on a MacBook Pro with M2 Pro and macOS 27. The bead costs a little only while the pointer moves, because the eye follows it.',
  watchTitle: ['It hangs in the corner.', 'It keeps an eye on things.'],
  watchSub: 'People hang a nazar boncuğu over what they value most. This one watches over your work, all day, and asks for nothing.',
  watch: [
    ['You always know', 'The eye turns red while it records, on the bead and in the menu bar. Never in silence.'],
    ['Nothing gets lost', 'Recordings are written to disk piece by piece. If the computer dies in the middle, everything up to the last few seconds is still there.'],
    ['It rests when you do', 'While it hangs there it costs your computer next to nothing. The eye moves only when your pointer does.']
  ],
  safeTitle: 'Nothing up its sleeve.',
  safeSub: 'An app that can see your screen has to be one you can see into.',
  open: ['Open source, every line', 'MIT licence. Read it, build it yourself, or change it.', 'Read the code'],
  permitTitle: 'Asks first, says why',
  permits: [['Screen', 'at the start, to record it'], ['Microphone', 'at the start, to hear you'], ['Camera', 'only when you use it'], ['Documents', 'only when you save there']],
  local: ['Stays on your computer', 'No account, no cloud, no analytics. What a password manager marks as secret is never kept.'],
  net: ['Goes online once a day', 'To see whether there is a new version, and to read a small news file. Nothing is installed unless you say so, and both can be turned off.'],
  langTitle: 'Speaks your language',
  langSub: 'Twelve languages, all in the app. If a word sounds wrong in yours, it is open for you to correct.',
  installTitle: 'Ready before your tea cools.',
  installSub: 'Three steps, and the first one is a download.',
  steps3: [['Download', 'One small file.'], ['Install it', 'On the Mac, drag it into Applications. On Windows, open it and press Next.'], ['Click the eye', 'The Mac asks for the screen and the microphone once. Then you are recording.']],
  mac: ['Mac', 'macOS 14 or later, Apple silicon and Intel'],
  win: ['Windows', 'Windows 10 and 11, 64-bit'],
  get: 'Download {0}',
  fresh: 'Newest version', notes: 'What is in it',
  firstOpen: ['macOS will stop the first start', 'This version is not registered with Apple yet, so macOS says that it cannot check it. Press Done, open System Settings, Privacy & Security, scroll down and choose Open Anyway. You do this once.'],
  firstOpenWin: ['Windows may stop the first start', 'This version is not signed yet, so Windows says that it does not know it. Choose More info, then Run anyway. You do this once.'],
  faqTitle: 'Good to know',
  faq: [
    ['Is it really free?', 'Yes. Boncuk is open source under the MIT licence. You can download it, read it and build it yourself.'],
    ['Can it record without me noticing?', 'No. It starts only when you start it, counts down first, and its eye is red until you stop.'],
    ['Where do my recordings go?', 'Into Documents, in a Boncuk folder. It can also ask you after each recording, and you can choose other folders.'],
    ['My Mac has no notch.', 'Then the bead hangs from the menu bar, on the left or on the right. You can also hide it and use the icon.'],
    ['Is it the same on Windows?', 'The same bead, the same panel, the same player, with Ctrl in place of ⌘. Captions are only on the Mac for now, and with the camera on, a window you record should stay in front.'],
    ['What is it built with?', 'Rust and Tauri 2, with the recorder and the encoders that macOS and Windows already have. That is why it is so small.'],
    ['How do I get new versions?', 'Boncuk looks once a day and tells you. One click downloads it, checks its signature and opens the new version. It never does that while you record.'],
    ['What does the bead mean?', 'A nazar boncuğu is a glass eye against the evil eye. Masters near İzmir still make it by hand at the furnace. If it cracks, it is said to have met a heavy look.']
  ] as [string, string][],
  endTitle: ['Hang one', 'on your screen.'],
  source: 'Source on GitHub',
  madeBy: 'Made in Tokyo by',
  footer: 'Hung by hand, on a red cord.'
};

export type Words = typeof en;

const tr: Words = {
  nav: { tour: 'Tur', features: 'Neler yapar', safe: 'Güven', faq: 'Sorular' },
  download: 'Kurulum',
  back: 'Boncuk’u yapan Ramazan Doğan’ın sitesine dön',
  up: 'Yukarı çık',
  theme: { light: 'Açık', dark: 'Koyu' },
  sound: { on: 'Sesleri aç', off: 'Sesleri kapat' },
  kicker: 'Ücretsiz ve açık kaynak · Mac ve Windows için',
  title: ['Tek dokunuş.', 'Gerisi boncukta.'],
  lead: 'Boncuk, ekranınızın tepesinden sarkan minik bir cam göz. Dokunun; ekranınızı ya da sesinizi kaydetsin, koca videoları küçültsün, kopyaladığınız her şeyi saklasın.',
  meet: 'Boncukla tanışın',
  toInstall: 'Kuruluma götür',
  jobs: [['Ekranı kaydeder', 'Tamamını, bir pencereyi ya da bir alanı'], ['Sesinizi kaydeder', 'Yalnız bir kısmı yeniden söyleyebilirsiniz'], ['Dosyayı küçültür', 'Boyutu siz söyleyin, o sığdırsın'], ['Kopyaladığınızı unutmaz', 'Tek tuşla geri gelir']],
  hint: 'Yaklaşın, sevinir. Çekin, sallanır.',
  deskTitle: ['Nereye isterseniz', 'oraya asın.'],
  deskSub: 'Mac’te çentiğe, sola ya da sağa. Windows’ta ekranın tepesine, sola ya da sağa. İsterseniz gizleyin, yalnız simgesi kalsın. Paneli görmek için boncuğa dokunun.',
  desk: { left: 'Sol', notch: 'Çentik', right: 'Sağ', hidden: 'Gizli', place: 'Boncuğun yeri', size: 'Boyu', small: 'Küçük', normal: 'Normal', large: 'Büyük' },
  tourTitle: 'Göz, kayıt düğmesinin ta kendisi',
  tourSub: 'Proje yok, sahne yok, dışa aktarma penceresi yok. Bakıyorsunuz, dokunuyorsunuz, kaydediyor.',
  film: 'Filmi izleyin',
  scenes: [
    { shot: 'screen', tab: 'Ekran', title: 'Kaydedeceğinizi gösterin', body: 'Bir pencereye dokunun, o kaydedilsin. Masaüstüne dokunun, bütün ekran kaydedilsin. Alan için sürükleyin. Mikrofon, bilgisayarın sesi ve kamera birer tuş.' },
    { shot: 'count', tab: '3, 2, 1', title: 'Üç, iki, bir', body: 'Kayıttan önce boncuk kendi gözünde geri sayar. Vazgeçtiniz mi? Esc.' },
    { shot: 'voice', tab: 'Ses', title: 'Yalnız o kısmı yeniden söyleyin', body: 'Diliniz mi sürçtü? O cümleyi seçip yeniden söyleyin; uzun ya da kısa olabilir. Ham kayıt hiç değişmez, geri almak hep mümkün.' },
    { shot: 'render', tab: 'Render', title: 'Koca dosyayı bırakın, tüy gibi alın', body: 'Telefonunuzdan gelen dahil, istediğiniz video ya da ses. Bir boyut söyleyin ya da çözünürlüğü, H.265 veya H.264’ü, akıcılığı ve sesi kendiniz seçin. Aslına dokunulmaz.' },
    { shot: 'clips', tab: 'Pano', title: 'Kopyaladığınız her şey', body: 'Hangi uygulamada olursanız olun tek tuşla ekranın ortasında açılır. Arayın, oklarla seçin ya da tutup klasöre, yazının içine sürükleyin.' }
  ],
  whyTitle: ['Bir dakikalık kayıt', 'on dakika sürmemeli.'],
  whySub: 'Büyük uygulamalar önce kendilerini öğretmek ister. Daha ilk saniye kaydedilmeden bunların hepsini yapmış olursunuz.',
  steps: ['Uygulamanın açılmasını bekle', 'Proje oluştur', 'Sahne kur', 'Kaynakları ekle', 'Kodlayıcı seç', 'Kaydet', 'Hatalı yeri kırp', 'Dışa aktar', 'Dosyayı bul', 'Küçült', 'Şimdi paylaş'],
  whyEnd: ['Boncuk’ta', 'tek dokunuş.'],
  whyNote: 'Durdurduğunuz an yapıştırılmaya hazır.',
  featuresTitle: 'Boncuk kadar küçük. Bir çekmece dolusu uygulama kadar hünerli.',
  featuresSub: 'Kayıt cihazı, ses kabini, pano, altyazı ve küçültücü; hepsi tek bir simgede.',
  cards: {
    fps: ['Ekranınız kadar akıcı', 'Saniyede 120 kareye kadar. Mikrofonunuz ve bilgisayarın sesi ayrı kanallarda durur.'],
    voice: ['Kurgucu olmadan temiz ses', 'Gürültü gider, seviye YouTube’a ya da anlatıma göre ayarlanır, sürçen dil yerinde düzelir.'],
    clips: ['Pano unutmaz', 'Yazı, görsel ve dosyalar. Tutun, ait olduğu yere bırakın.'],
    captions: ['Konuşma yazıya dönüşür', 'Türkçe, İngilizce ve Japonca altyazı, kendi Mac’inizde hazırlanır. macOS 26 ister.'],
    captionLine: 'işte orada böyle asılı duruyor',
    shrink: ['Küçülür, bozulmaz', 'Sonucu aslıyla karşılaştırmadan “aynı” demez. Ya da boyutu siz söyleyin: bir dakikalık ProRes, 11,7 GB’tan 9,6 MB’a indi.'],
    levels: ['Aynı görünür', 'Çok az fark', 'Paylaşmalık'],
    camera: ['Köşede siz', 'Kamera ve görsel, kayıt sürerken dokuz yere yapışır.']
  },
  size: 'indirme boyutu',
  appSize: 'diskte uygulamanın tamamı',
  rustTag: 've Tauri 2',
  rustTitle: ['Rust ile yazıldı.', 'Cam kadar hafif.'],
  rustSub: 'Pek çok masaüstü uygulaması yanında koca bir tarayıcı getirir. Boncuk küçük tek bir program getirir; gerisini, bunu zaten iyi yapan macOS’a ya da Windows’a bırakır.',
  nums: [['0', '%', 'işlemci, orada asılı dururken'], ['120', ' kare', 'saniyede, ekranınız gösterebiliyorsa'], ['1', ' sn', 'denemelerimizde bir çökmenin en büyük bedeli']],
  rust: [
    ['Tek küçük motor', 'Kayıt, ses temizliği, pano ve dosyalar tek bir Rust programı. Başka uygulamaları çökerten pek çok hata, program daha derlenirken yakalanır.'],
    ['İçinde tarayıcı yok', 'Tauri, paneli sistemde zaten bulunan web görünümüyle çizer. O da yalnız siz paneli açınca açılır.'],
    ['Sistemin kendi kaydedicisi', 'Görüntüyü ScreenCaptureKit (Windows: Graphics Capture) alır, video çipi kodlar. ffmpeg yok, yanına kurulacak başka bir şey de yok.']
  ],
  rustNote: 'M2 Pro işlemcili bir MacBook Pro’da, macOS 27 ile ölçüldü. Boncuk yalnız fare oynarken biraz çalışır, çünkü göz onu izler.',
  watchTitle: ['Köşede durur.', 'Gözü hep üstünüzde.'],
  watchSub: 'Nazar boncuğu en değer verilen şeyin üstüne asılır. Bu da bütün gün işinizin başında bekler ve karşılığında hiçbir şey istemez.',
  watch: [
    ['Hep haberiniz olur', 'Kaydederken göz kırmızıya döner; hem boncukta hem menü çubuğunda. Sessizce kayıt almaz.'],
    ['Kayıt kaybolmaz', 'Kayıt diske parça parça yazılır. Bilgisayar ortasında kapansa bile son birkaç saniyeye kadarı yerinde durur.'],
    ['Siz durunca o da durur', 'Orada asılıyken bilgisayarınızı neredeyse hiç yormaz. Göz, yalnız fareniz oynayınca oynar.']
  ],
  safeTitle: 'Gizlisi saklısı yok.',
  safeSub: 'Ekranınızı görebilen bir uygulamanın, sizin de içini görebileceğiniz bir uygulama olması gerekir.',
  open: ['Her satırı açık kaynak', 'MIT lisansı. Okuyun, kendiniz derleyin ya da değiştirin.', 'Kodu okuyun'],
  permitTitle: 'Önce sorar, nedenini söyler',
  permits: [['Ekran', 'başta, kaydetmek için'], ['Mikrofon', 'başta, sizi duymak için'], ['Kamera', 'yalnız kullanırsanız'], ['Belgeler', 'yalnız oraya kaydederken']],
  local: ['Bilgisayarınızdan çıkmaz', 'Hesap yok, bulut yok, izleme yok. Parola yöneticilerinin gizli dediklerini hiç saklamaz.'],
  net: ['Günde bir kez internete çıkar', 'Yeni sürüm var mı diye bakar, küçük bir duyuru dosyası okur. Siz istemeden hiçbir şey kurmaz; ikisini de kapatabilirsiniz.'],
  langTitle: 'Sizin dilinizi konuşur',
  langSub: 'On iki dilin hepsi uygulamada. Kendi dilinizde kulağınızı tırmalayan bir söz varsa, düzeltmeniz için açık.',
  installTitle: 'Çayınız soğumadan hazır.',
  installSub: 'Üç adım, ilki de indirmek.',
  steps3: [['İndirin', 'Küçücük tek bir dosya.'], ['Kurun', 'Mac’te Uygulamalar’a sürükleyin. Windows’ta açın, İleri’ye basın.'], ['Göze dokunun', 'Mac ekran ve mikrofon için bir kez izin sorar. Sonra kayıttasınız.']],
  mac: ['Mac', 'macOS 14 ve sonrası, Apple silicon ve Intel'],
  win: ['Windows', 'Windows 10 ve 11, 64 bit'],
  get: '{0} sürümünü indir',
  fresh: 'En yeni sürüm', notes: 'İçinde neler var',
  firstOpen: ['İlk açılışı macOS durdurur', 'Bu sürüm henüz Apple’a kayıtlı değil, o yüzden macOS onu denetleyemediğini söyler. Bitti’ye basın; Sistem Ayarları, Gizlilik ve Güvenlik bölümünde aşağı inip Yine de Aç’ı seçin. Bunu yalnız bir kez yaparsınız.'],
  firstOpenWin: ['İlk açılışı Windows durdurabilir', 'Bu sürüm henüz imzalı değil, o yüzden Windows onu tanımadığını söyler. Ek bilgi’ye, sonra Yine de çalıştır’a basın. Bunu yalnız bir kez yaparsınız.'],
  faqTitle: 'Aklınıza takılırsa',
  faq: [
    ['Gerçekten ücretsiz mi?', 'Evet. Boncuk, MIT lisansıyla açık kaynak. İndirebilir, okuyabilir, kendiniz derleyebilirsiniz.'],
    ['Haberim olmadan kayıt alabilir mi?', 'Hayır. Yalnız siz başlatınca başlar, önce geri sayar ve siz durdurana kadar gözü kırmızı kalır.'],
    ['Kayıtlarım nereye gidiyor?', 'Belgeler’deki Boncuk klasörüne. İsterseniz her kayıttan sonra size sorar, isterseniz başka klasör seçersiniz.'],
    ['Mac’imde çentik yok.', 'O zaman boncuk menü çubuğunun soluna ya da sağına asılır. Gizleyip yalnız simgesini de kullanabilirsiniz.'],
    ['Windows’ta da aynı mı?', 'Aynı boncuk, aynı panel, aynı oynatıcı; ⌘ yerine Ctrl. Altyazı şimdilik yalnız Mac’te. Bir de kamera açıkken kaydettiğiniz pencere önde durmalı.'],
    ['Neyle yapıldı?', 'Rust ve Tauri 2 ile; macOS’ta ve Windows’ta zaten bulunan kaydedici ve kodlayıcıları kullanır. Bu kadar küçük olması bundan.'],
    ['Yeni sürümler nasıl geliyor?', 'Boncuk günde bir kez bakar ve haber verir. Tek dokunuşla indirir, imzasını denetler ve yeni sürümü açar. Kayıt sürerken bunu asla yapmaz.'],
    ['Boncuk ne demek?', 'Nazar boncuğu, kem göze karşı camdan bir göz. İzmir yakınındaki ustalar onu hâlâ ocak başında elle yapar. Çatlarsa ağır bir bakışı karşıladığına inanılır.']
  ],
  endTitle: ['Siz de', 'bir boncuk asın.'],
  source: 'GitHub’da kaynak kodu',
  madeBy: 'Tokyo’da yapan:',
  footer: 'Kırmızı ipe elle asıldı.'
};

const ALL = { tr, en, de, es, fr, pt, ru, ar, hi, zh, ja, ko };
export type Tongue = keyof typeof ALL;
export const COPY: Record<Tongue, Words> = ALL;
/** The languages of the app, in its order and by the names that their speakers use. */
export const LANGUAGES: [Tongue, string][] = [
  ['tr', 'Türkçe'], ['en', 'English'], ['de', 'Deutsch'], ['es', 'Español'], ['fr', 'Français'], ['pt', 'Português'],
  ['ru', 'Русский'], ['ar', 'العربية'], ['hi', 'हिन्दी'], ['zh', '简体中文'], ['ja', '日本語'], ['ko', '한국어']
];
export const HELLO: [string, string][] = [['tr', 'Merhaba'], ['en', 'Hello'], ['zh', '你好'], ['hi', 'नमस्ते'], ['es', 'Hola'], ['ar', 'مرحبا'], ['fr', 'Bonjour'], ['pt', 'Olá'], ['ru', 'Привет'], ['ja', 'こんにちは'], ['de', 'Hallo'], ['ko', '안녕하세요']];
