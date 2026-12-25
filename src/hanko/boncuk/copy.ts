// All words on the Boncuk page, in English and Turkish.
import type { L } from '../copy';

const en = {
  nav: { how: 'How it works', facts: 'Inside', home: 'Ramazan Doğan' },
  theme: { light: 'Light', dark: 'Dark' },
  kicker: 'Open source · for the Mac',
  title: 'A recorder that hangs from the notch.',
  lead: 'A nazar boncuğu is the glass eye people hang over what they value most. On a Mac, that place is the notch. Click the eye, and it records your screen or your voice.',
  source: 'Source on GitHub',
  status: 'In development. There is no download yet.',
  hint: 'Pull the bead. It is on a real cord, more or less.',
  howTitle: 'The eye is the record button',
  howSub: 'Same rings, same place, on every tab. Red means it is recording.',
  scenes: [
    { shot: 'screen', title: 'Point at what you want', body: 'Click a window to record it, or the desktop to record that whole display. Drag for an area. Up to 120 frames a second, with the microphone and the Mac’s sound on separate tracks.' },
    { shot: 'count', title: 'Three, two, one', body: 'The bead counts down in its own eye before anything is recorded. Changed your mind? Esc.' },
    { shot: 'voice', title: 'Say it again', body: 'Select the sentence that went wrong and say it again, longer or shorter. Or go ten seconds back while you speak. The raw take never changes, so undo always works.' },
    { shot: 'clips', title: 'What you copied is still there', body: 'Text, pictures and files, with search. It is off until you turn it on, it stays on your Mac, and it skips what a password manager marks as secret.' }
  ],
  whyTitle: 'Made to be left alone',
  whySub: 'It hangs there all day, so it has to cost nothing.',
  facts: [
    ['Never loses a take', 'Video is written in fragments while you record. I killed the app in the middle of recordings; the files opened, missing a second at most.'],
    ['9 MB', 'The app uses the encoders macOS already has. No ffmpeg, no bundled browser.'],
    ['Stays on the Mac', 'No account, no cloud, no analytics. Captions are made on the device.'],
    ['Built with', 'Rust and Tauri 2, ScreenCaptureKit, AVFoundation and AppKit. The panel is plain TypeScript.'],
    ['Needs', 'macOS 14 or later. Captions need macOS 26. Turkish and English.'],
    ['Licence', 'MIT. Code, translations and sharp opinions are welcome.']
  ],
  threadTitle: 'It hangs on the same red thread',
  threadBody: 'The thread that runs through my site ties people together. This one holds an eye that keeps watch. Two old beliefs, from the two ends of the road I took.',
  back: 'Back to my site',
  footer: 'Made by hand, one knot at a time.'
};

const tr: typeof en = {
  nav: { how: 'Nasıl çalışır', facts: 'İçinde ne var', home: 'Ramazan Doğan' },
  theme: { light: 'Açık', dark: 'Koyu' },
  kicker: 'Açık kaynak · Mac için',
  title: 'Çentikten sarkan bir kaydedici.',
  lead: 'Nazar boncuğu, en değer verilen şeyin üstüne asılır. Mac’te orası çentik. Göze dokunun, ekranınızı ya da sesinizi kaydetsin.',
  source: 'GitHub’da kaynak kodu',
  status: 'Geliştiriliyor. Henüz indirilecek bir sürüm yok.',
  hint: 'Boncuğu çekin. Aşağı yukarı gerçek bir ipe bağlı.',
  howTitle: 'Göz, kayıt düğmesinin ta kendisi',
  howSub: 'Her sekmede aynı halkalar, aynı yerde. Kırmızıysa kaydediyor.',
  scenes: [
    { shot: 'screen', title: 'Kaydedeceğinizi gösterin', body: 'Bir pencereye dokunun, o kaydedilsin. Masaüstüne dokunun, o ekranın tamamı kaydedilsin. Alan için sürükleyin. Saniyede 120 kareye kadar; mikrofon ve Mac’in sesi ayrı kanallarda.' },
    { shot: 'count', title: 'Üç, iki, bir', body: 'Kayıttan önce boncuk kendi gözünde geri sayar. Vazgeçtiniz mi? Esc.' },
    { shot: 'voice', title: 'Yeniden söyleyin', body: 'Hatalı cümleyi seçip yeniden söyleyin; uzun ya da kısa olabilir. Konuşurken on saniye geri de gidebilirsiniz. Ham kayıt hiç değişmez, o yüzden geri almak hep mümkün.' },
    { shot: 'clips', title: 'Kopyaladığınız hâlâ orada', body: 'Yazı, görsel ve dosyalar, aramasıyla birlikte. Siz açana kadar kapalı durur, Mac’inizden çıkmaz ve parola yöneticilerinin gizli dediklerini saklamaz.' }
  ],
  whyTitle: 'Kendi hâline bırakılsın diye',
  whySub: 'Bütün gün orada asılı duruyor, o yüzden yük olmamalı.',
  facts: [
    ['Kayıt kaybolmaz', 'Video, siz kaydederken parça parça diske yazılır. Uygulamayı kaydın ortasında zorla kapattım; dosyalar açıldı, eksik en çok bir saniyeydi.'],
    ['9 MB', 'macOS’ta zaten olan kodlayıcıları kullanır. ffmpeg yok, içinde ayrı bir tarayıcı yok.'],
    ['Mac’inizde kalır', 'Hesap yok, bulut yok, izleme yok. Altyazılar cihazın içinde hazırlanır.'],
    ['Neyle yapıldı', 'Rust ve Tauri 2, ScreenCaptureKit, AVFoundation ve AppKit. Panel düz TypeScript.'],
    ['Ne gerekir', 'macOS 14 ya da sonrası. Altyazı için macOS 26. Türkçe ve İngilizce.'],
    ['Lisans', 'MIT. Koda, çeviriye ve açık sözlü görüşlere kapımız açık.']
  ],
  threadTitle: 'Aynı kırmızı ipe asılı',
  threadBody: 'Sitemin içinden geçen ip insanları birbirine bağlıyor. Bu ip ise nöbet tutan bir gözü taşıyor. Yürüdüğüm yolun iki ucundan, iki eski inanış.',
  back: 'Siteme dönün',
  footer: 'Elde yapıldı, düğüm düğüm.'
};

export const COPY: Record<L, typeof en> = { en, tr };
