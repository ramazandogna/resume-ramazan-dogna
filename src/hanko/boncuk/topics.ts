// Pages about one job of Boncuk each, for people who look for that job and not for Boncuk.
// Every page says something of its own; a language gets one only when its text is written.
import type { Tongue } from './copy';

export type TopicId = 'voice' | 'shrink';
export type Topic = {
  path: string; seo: { title: string; about: string }; name: string; tag: string; title: [string, string]; lead: string; shot: string;
  parts: [string, string][]; howTitle: string; how: [string, string][]; faqTitle: string; faq: [string, string][]; get: string; more: string;
};

export const TOPICS: Partial<Record<Tongue, Record<TopicId, Topic>>> = {
  tr: {
    shrink: {
      path: '/tr/video-boyutu-kucultme/',
      seo: { title: 'Ücretsiz video boyutu küçültme programı: Mac ve Windows', about: 'Video boyutunu 100, 50, 25 ya da 10 MB’ın altına düşürün. MacBook ve Windows için ücretsiz video boyutu düşürücü: internete yüklemez, filigran koymaz.' },
      name: 'Video boyutu küçültme', tag: 'Ücretsiz video boyutu düşürücü · Mac ve Windows',
      title: ['Video boyutunu küçültün,', 'internete yüklemeden.'],
      lead: 'Videoyu Boncuk’a bırakın, kaç MB olsun istediğinizi seçin. Gerisini bilgisayarınızın kendi video çipi yapar. Hesap yok, filigran yok, ücret yok.',
      shot: 'Boncuk’un Render sekmesi: 1,2 GB’lık bir video, en çok 10 MB olacak şekilde küçültülüyor',
      parts: [
        ['Boyutu siz söyleyin', '100, 50, 25 ya da 10 MB seçin; video o boyutun altında kalır. Boncuk, akıcılığı ve çözünürlüğü yalnız gerektiği kadar düşürür. Sığmayacaksa bunu baştan söyler.'],
        ['Kaliteyi göz kararı bırakmaz', '“Aynı görünür” seçeneğinde örnek parçaları aslıyla karşılaştırır, yetmezse kaliteyi yükseltir. Kayda değer küçülme olmayacaksa bunu söyler, dosyanızı olduğu gibi bırakır.'],
        ['Dosyanız sizde kalır', 'Çevrim içi video küçültücüler dosyayı önce sunucularına yükletir. Boncuk her şeyi bilgisayarınızda yapar. Yükleme beklemezsiniz, videonuzu başkası görmez.'],
        ['Büyük fark', 'Bir dakikalık ProRes video denememizde 11,7 GB’tan 9,6 MB’a indi. Telefondan gelen ya da zaten sıkıştırılmış videolarda fark daha az olur.'],
      ],
      howTitle: 'MacBook’ta video boyutu nasıl düşürülür?',
      how: [['Render sekmesini açın', 'Boncuğa dokunun. Videoyu panele sürükleyin ya da dosyayı seçin.'], ['Boyutu seçin', '10, 25, 50, 100 MB ya da bir kalite. Beklenen boyutu önceden görürsünüz.'], ['Render et’e basın', 'Yeni bir kopya oluşur, aslına dokunulmaz. Windows’ta da adımlar aynı.']],
      faqTitle: 'Video küçültme üzerine',
      faq: [
        ['Video küçülünce kalitesi bozulur mu?', '“Aynı görünür” seçeneği çözünürlüğü ve kare hızını korur, sonucu da aslıyla karşılaştırır. Çok küçük bir boyut seçerseniz görüntü elbette sadeleşir; uzun bir video 10 MB’a sığarken netlik kaybeder.'],
        ['Hangi video dosyalarını küçültür?', 'MP4 ve MOV. iPhone’un çektiği videolar da bunlara girer. MKV ve WebM şimdilik desteklenmiyor.'],
        ['H.265 mi, H.264 mü seçmeliyim?', 'H.265 aynı görüntüyü daha küçük dosyada tutar. H.264 daha eski cihazlarda da açılır. Videoyu kime göndereceğinizi bilmiyorsanız H.264 daha güvenli.'],
        ['E-postaya sığacak kadar küçülür mü?', 'Gmail en çok 25 MB’lık ek gönderir. 10 MB’ı seçerseniz rahatça sığar.'],
        ['Gerçekten ücretsiz mi?', 'Evet. Boncuk açık kaynak; deneme süresi, dosya sınırı ya da filigranı yok. Windows sürümü beta, yani daha az denendi.'],
      ],
      get: 'Ücretsiz indirin', more: 'Boncuk’un yaptığı diğer işler',
    },
    voice: {
      path: '/tr/ses-kaydedici/',
      seo: { title: 'Ücretsiz ses kaydedici: Mac ve Windows için ses kaydı', about: 'Mac ve Windows için ücretsiz ses kaydedici. Gürültüyü azaltır, hatalı cümleyi yerinde yeniden kaydeder, sesi YouTube’a göre ayarlar. Hesap istemez.' },
      name: 'Ses kaydedici', tag: 'Ücretsiz ses kaydedici · Mac ve Windows',
      title: ['Ücretsiz ses kaydedici.', 'Diliniz sürçerse düzeltir.'],
      lead: 'Seslendirme, ders, podcast ya da kısa bir not. Göze dokunup konuşun. Hatalı cümleyi seçip yeniden söyleyin, kaydın geri kalanı yerinde kalsın.',
      shot: 'Boncuk’un Ses sekmesi: dalga üzerinde 6,3 saniyelik bir bölüm seçili, Yeniden söyle düğmesi görünüyor',
      parts: [
        ['Yalnız hatalı yeri söyleyin', 'Bölümü dalganın üstünde seçin ve yeniden söyleyin. Yenisi daha uzun ya da kısa olabilir. Kesip biçmek için ayrı bir program açmazsınız.'],
        ['On saniye geri', 'Konuşurken takıldınız mı? Tek tuşla on saniye geri dönün ve oradan sürdürün. Fikriniz değişirse geri alın.'],
        ['Gürültü azalır, seviye oturur', 'Gürültü temizliği beş kademeli. Seviyeyi YouTube için -14, anlatım için -16 LUFS’a getirir. P ve B harflerindeki patlamayı da yumuşatır.'],
        ['Ham kayıt hiç değişmez', 'Her değişiklik geri alınabilir. Kayıt, siz konuşurken diske parça parça yazılır; bilgisayar kapansa bile son birkaç saniyeye kadarı yerinde durur.'],
      ],
      howTitle: 'Bilgisayarda ses kaydı nasıl alınır?',
      how: [['Mikrofonu seçin', 'Ses sekmesini açın. Başlamadan önce ses seviyenizi görürsünüz.'], ['Göze dokunup konuşun', 'Üç, iki, bir. Göz, kayıt boyunca kırmızı kalır.'], ['Bitti’ye basın', 'Kayıt, Belgeler’deki Boncuk klasörüne gider ve yapıştırılmaya hazır olur.']],
      faqTitle: 'Ses kaydı üzerine',
      faq: [
        ['Süre sınırı var mı?', 'Boncuk süre sınırı koymaz. Sınır, diskinizdeki boş yerdir; yer azalınca uyarır.'],
        ['Bilgisayarın kendi sesini de kaydeder mi?', 'Evet, ekran kaydında. Mikrofonunuz ve bilgisayarın sesi ayrı kanallarda tutulur; gürültü temizliği yalnız sizin sesinize uygulanır.'],
        ['Kayıtlarım internete gider mi?', 'Hayır. Her şey bilgisayarınızda kalır. Hesap ve bulut yok.'],
        ['Kaydı yazıya döker mi?', 'Mac’te, macOS 26 ve sonrasında Türkçe, İngilizce ve Japonca altyazı çıkarır. Bunu da kendi Mac’inizde yapar. Windows’ta bu özellik henüz yok.'],
        ['Telefonda çalışır mı?', 'Hayır. Boncuk, Mac ve Windows bilgisayarlar için. Windows sürümü beta, yani daha az denendi.'],
      ],
      get: 'Ücretsiz indirin', more: 'Boncuk’un yaptığı diğer işler',
    },
  },
  en: {
    shrink: {
      path: '/video-compressor/',
      seo: { title: 'Free video compressor for Mac and Windows, works offline', about: 'Make a video smaller than 100, 50, 25 or 10 MB. A free, open-source video compressor for MacBook and Windows. No upload, no watermark, no account.' },
      name: 'Video compressor', tag: 'Free video compressor · Mac and Windows',
      title: ['Make a video smaller,', 'without uploading it.'],
      lead: 'Drop a video on Boncuk and choose how many megabytes it may have. The video chip in your own computer does the rest. No account, no watermark, no price.',
      shot: 'The Render tab of Boncuk: a video of 1.2 GB is about to become at most 10 MB',
      parts: [
        ['You name the size', 'Choose 100, 50, 25 or 10 MB, and the copy stays below it. Boncuk lowers the frames and the resolution only as far as it has to. If a size cannot be reached, it says so first.'],
        ['Quality is checked, not guessed', 'With “looks the same”, it compares samples with the original and raises the quality until they match. If the result would hardly be smaller, it tells you and keeps your file.'],
        ['Your file stays with you', 'Online compressors ask you to upload the video first. Boncuk works on your computer, so there is no upload to wait for and nobody else sees it.'],
        ['A big difference', 'In our test, one minute of ProRes went from 11.7 GB to 9.6 MB. Videos that are already compressed, like those from a phone, shrink less.'],
      ],
      howTitle: 'How to reduce video size on a MacBook',
      how: [['Open the Render tab', 'Click the bead. Drag the video onto the panel, or choose a file.'], ['Choose a size', '10, 25, 50 or 100 MB, or a quality. You see the expected size first.'], ['Press Render', 'You get a new copy, and the original stays as it was. The steps are the same on Windows.']],
      faqTitle: 'About making videos smaller',
      faq: [
        ['Does the video lose quality?', '“Looks the same” keeps the resolution and the frame rate, and compares the result with the original. A very small size does cost detail: a long video cannot stay sharp in 10 MB.'],
        ['Which files can it compress?', 'MP4 and MOV, which includes videos from an iPhone. MKV and WebM are not supported for now.'],
        ['H.265 or H.264?', 'H.265 holds the same picture in a smaller file. H.264 opens on older devices too. If you do not know who will watch it, H.264 is the safer choice.'],
        ['Can I get it small enough for an email?', 'Gmail sends attachments of up to 25 MB. Choose 10 MB and it fits with room to spare.'],
        ['Is it really free?', 'Yes. Boncuk is open source, with no trial, no file limit and no watermark. The Windows version is a beta, so it has been tested less.'],
      ],
      get: 'Download for free', more: 'What else Boncuk does',
    },
    voice: {
      path: '/voice-recorder/',
      seo: { title: 'Free voice recorder for Mac and Windows, no account', about: 'A free, open-source voice recorder for Mac and Windows. Say a wrong sentence again in place, reduce noise, set the level for YouTube. No account.' },
      name: 'Voice recorder', tag: 'Free voice recorder · Mac and Windows',
      title: ['A free voice recorder', 'that forgives a slip.'],
      lead: 'A voice-over, a lesson, a podcast or a quick note. Click the eye and speak. Select the sentence that went wrong and say it again; the rest of the take stays where it is.',
      shot: 'The Voice tab of Boncuk: 6.3 seconds are selected on the wave, next to a button to say them again',
      parts: [
        ['Say only the wrong part again', 'Select it on the wave and speak. The new part may be longer or shorter. You need no second program to cut and join.'],
        ['Ten seconds back', 'Lost the thread? One key takes you ten seconds back, and you go on from there. Undo brings the old words back.'],
        ['Less noise, the right level', 'Noise removal has five steps. The level is set to -14 LUFS for YouTube or -16 for narration, and the pop in P and B gets softer.'],
        ['The raw take never changes', 'Every change can be undone. The recording is written to disk while you speak, so even if the computer dies, all but the last few seconds is there.'],
      ],
      howTitle: 'How to record your voice on a computer',
      how: [['Choose the microphone', 'Open the Voice tab. You see your level before you start.'], ['Click the eye and speak', 'Three, two, one. The eye stays red while it records.'], ['Press Done', 'The recording goes to the Boncuk folder in Documents, and is ready to paste.']],
      faqTitle: 'About recording your voice',
      faq: [
        ['Is there a time limit?', 'Boncuk sets none. The free space on your disk is the limit, and it warns you when that runs low.'],
        ['Does it record the sound of the computer too?', 'Yes, in a screen recording. Your microphone and the computer’s sound stay on separate tracks, and noise removal touches only your voice.'],
        ['Do my recordings go online?', 'No. Everything stays on your computer. There is no account and no cloud.'],
        ['Can it turn speech into text?', 'On a Mac with macOS 26 or later it makes captions in Turkish, English and Japanese, on the Mac itself. Windows does not have this yet.'],
        ['Does it work on a phone?', 'No, Boncuk is for Mac and Windows computers. The Windows version is a beta, so it has been tested less.'],
      ],
      get: 'Download for free', more: 'What else Boncuk does',
    },
  },
};

export const TOPIC_IDS: TopicId[] = ['voice', 'shrink'];
