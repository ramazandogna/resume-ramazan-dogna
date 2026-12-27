import logo from '../../assets/boncuk/logo.svg';
import { pathOf } from './address';
import type { Tongue } from './copy';

/** The page with the numbers: how many people use Boncuk, and where. */
export const NUMBERS: Partial<Record<Tongue, Record<'path' | 'title' | 'about' | 'name' | 'head' | 'lead' | 'people' | 'month' | 'today' | 'downloads' | 'where' | 'systems' | 'versions' | 'week' | 'none' | 'failed' | 'other' | 'howTitle' | 'how' | 'off' | 'get', string>>> = {
  en: {
    path: '/stats/', title: 'Boncuk in numbers: people, countries and downloads', about: 'How many people use Boncuk, in which countries, and how often it was downloaded. Everyone sees the same numbers.',
    name: 'Numbers', head: 'Where the beads hang.', lead: 'Everyone sees the same numbers, and so do we. There is no other list.',
    people: 'people have hung a Boncuk', month: 'this month', today: 'today', downloads: 'downloads here', where: 'Countries', systems: 'Computers', versions: 'Versions', week: 'the last seven days',
    none: 'The first bead has not been counted yet.', failed: 'The numbers cannot be reached now. Try again in a while.', other: 'Somewhere else',
    howTitle: 'How we count without knowing you', how: 'Once a day Boncuk sends its version, the kind of computer, the country and how many days ago it was last counted. No name, no number that belongs to you, and nothing about what you record. Only sums are kept.',
    off: 'You can turn it off in Settings, About. Then nothing is sent.', get: 'See Boncuk',
  },
  tr: {
    path: '/tr/sayilar/', title: 'Sayılarla Boncuk: kullananlar, ülkeler, indirmeler', about: 'Boncuk’u kaç kişi, hangi ülkelerde kullanıyor, kaç kez indirildi? Herkes aynı sayıları görür.',
    name: 'Sayılar', head: 'Boncuklar nerede asılı?', lead: 'Siz ne görüyorsanız biz de onu görüyoruz. Başka bir liste yok.',
    people: 'kişi Boncuk astı', month: 'bu ay', today: 'bugün', downloads: 'indirme, bu siteden', where: 'Ülkeler', systems: 'Bilgisayarlar', versions: 'Sürümler', week: 'son yedi gün',
    none: 'Henüz sayılan bir boncuk yok.', failed: 'Sayılara şu an ulaşılamıyor. Biraz sonra yeniden deneyin.', other: 'Başka bir yer',
    howTitle: 'Sizi tanımadan nasıl sayıyoruz?', how: 'Boncuk günde bir kez sürümünü, bilgisayarın türünü, ülkeyi ve en son kaç gün önce sayıldığını gönderir. Adınız, size ait bir numara ya da kaydettikleriniz gönderilmez. Yalnız toplamlar saklanır.',
    off: 'Ayarlar, Hakkında bölümünden kapatabilirsiniz. O zaman hiçbir şey gönderilmez.', get: 'Boncuk’u görün',
  },
};

/** Browsers know the names of the countries, but not those of the continents. */
const LANDS: Partial<Record<Tongue, Record<string, string>>> = {
  en: { af: 'Africa', as: 'Asia', eu: 'Europe', na: 'North America', sa: 'South America', oc: 'Oceania' },
  tr: { af: 'Afrika', as: 'Asya', eu: 'Avrupa', na: 'Kuzey Amerika', sa: 'Güney Amerika', oc: 'Okyanusya' },
};

const CONTINENTS: Record<string, string> = {
  af: 'DZ AO BJ BW BF BI CM CV CF TD KM CG CD CI DJ EG GQ ER SZ ET GA GM GH GN GW KE LS LR LY MG MW ML MR MU YT MA MZ NA NE NG RE RW SH ST SN SC SL SO ZA SS SD TZ TG TN UG EH ZM ZW',
  as: 'AF AM AZ BH BD BT BN KH CN CY GE HK IN ID IR IQ IL JP JO KZ KW KG LA LB MO MY MV MN MM NP KP OM PK PS PH QA SA SG KR LK SY TW TJ TH TL TR TM AE UZ VN YE',
  eu: 'AX AL AD AT BY BE BA BG HR CZ DK EE FO FI FR DE GI GR GG HU IS IE IM IT JE XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI SJ ES SE CH UA GB VA',
  na: 'AI AG AW BS BB BZ BM BQ VG CA KY CR CU CW DM DO SV GL GD GP GT HT HN JM MQ MX MS NI PA PR BL KN LC MF PM VC SX TT TC US VI',
  sa: 'AR BO BR CL CO EC FK GF GY PY PE SR UY VE',
  oc: 'AS AU CK FJ PF GU KI MH FM NR NC NZ NU NF MP PW PG PN WS SB TK TO TV VU WF',
};

/** Runs as it is written here, in a page that has no other script. */
const FILL = `(function(){
var box=document.querySelector('.census'),w=JSON.parse(box.dataset.words),lang=document.documentElement.lang,C=JSON.parse(box.dataset.continents);
var n=function(v){return v.toLocaleString(lang)},names=new Intl.DisplayNames([lang],{type:'region'});
var name=function(c){try{return c==='ZZ'?w.other:names.of(c)}catch(e){return w.other}};
var SYS={'macos-aarch64':'Mac, Apple silicon','macos-x86_64':'Mac, Intel','windows-x86_64':'Windows'};
function rows(id,all,label){var keys=Object.keys(all).sort(function(a,b){return all[b]-all[a]}),sum=keys.reduce(function(s,k){return s+all[k]},0),list=document.getElementById(id);
keys.slice(0,40).forEach(function(k){var li=document.createElement('li'),b=document.createElement('b'),i=document.createElement('i'),v=document.createElement('span');
b.textContent=label(k);v.textContent=id==='where'||id==='lands'?n(all[k]):(all[k]/sum).toLocaleString(lang,{style:'percent'});i.style.setProperty('--w',all[k]/all[keys[0]]);li.append(b,v,i);list.append(li)});}
fetch('/api/count.php').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
document.getElementById('people').textContent=n(d.people);document.getElementById('month').textContent=n(d.month);document.getElementById('today').textContent=n(d.today);document.getElementById('downloads').textContent=n(d.downloads.mac+d.downloads.win);
if(!d.people){document.getElementById('say').textContent=w.none;return}
var lands={};Object.keys(d.countries).forEach(function(c){var at=Object.keys(C).find(function(k){return C[k].split(' ').indexOf(c)>=0})||'ZZ';lands[at]=(lands[at]||0)+d.countries[c]});
rows('lands',lands,function(k){return w.lands[k]||w.other});rows('where',d.countries,name);rows('systems',d.systems,function(k){return SYS[k]||k});rows('versions',d.versions,function(k){return 'Boncuk '+k});box.classList.add('is-full');
}).catch(function(){document.getElementById('say').textContent=w.failed});
})()`;

export default function Numbers({ lang }: { lang: Tongue }) {
  const w = NUMBERS[lang]!, home = pathOf(lang);
  return (
    <div className="hk bk topic">
      <div className="air" aria-hidden />
      <header className="top">
        <a className="brand" href={home} aria-label="Boncuk"><img src={logo} alt="" width="26" height="30" /><span className="word">BONCUK</span></a>
        <div className="top__end">
          {(Object.keys(NUMBERS) as Tongue[]).filter(l => l !== lang).map(l => <a key={l} className="btn btn--small topic__lang" href={NUMBERS[l]!.path} lang={l} hrefLang={l}>{l === 'tr' ? 'Türkçe' : 'English'}</a>)}
          <a className="btn btn--blue btn--small" href={home}>{w.get}</a>
        </div>
      </header>
      <main className="census" data-words={JSON.stringify({ other: w.other, none: w.none, failed: w.failed, lands: LANDS[lang] })} data-continents={JSON.stringify(CONTINENTS)}>
        <section className="census__first">
          <div className="hung"><img className="hung__bead" src={logo} alt="" width="112" height="129" /></div>
          <h1>{w.head}</h1>
          <p className="census__big"><b id="people">…</b><span>{w.people}</span></p>
          <p className="census__small"><span><b id="month">…</b> {w.month}</span><span><b id="today">…</b> {w.today}</span><span><b id="downloads">…</b> {w.downloads}</span></p>
          <p className="say" id="say" role="status">{w.lead}</p>
        </section>
        <section className="census__lists">
          <div><h2>{w.where}</h2><ol id="lands" className="census__lands" /><ol id="where" /></div>
          <div><h2>{w.systems}</h2><small>{w.week}</small><ol id="systems" /><h2>{w.versions}</h2><small>{w.week}</small><ol id="versions" /></div>
        </section>
        <section className="census__how"><h2>{w.howTitle}</h2><p>{w.how}</p><p>{w.off}</p></section>
      </main>
      <footer className="low"><span className="word">BONCUK</span><a href="https://github.com/ramazandogna/boncuk">GitHub ↗</a></footer>
      <script dangerouslySetInnerHTML={{ __html: FILL }} />
    </div>
  );
}
