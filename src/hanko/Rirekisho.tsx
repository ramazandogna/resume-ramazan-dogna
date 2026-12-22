import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import profileImage from '../assets/images/vesika-suit.webp';
import { asOf, rirekisho as r, shokumu as s } from '../data/ja';
import './rirekisho.css';

type Doc = 'rirekisho' | 'shokumu';

type Row = { y: string; m: string; text: string };

function HistoryRows({ heading, rows }: { heading: string; rows: Row[] }) {
  return (
    <>
      <tr>
        <td />
        <td />
        <td className="jp-center">{heading}</td>
      </tr>
      {rows.map((row, i) => (
        <tr key={i}>
          <td className="jp-center">{row.y}</td>
          <td className="jp-center">{row.m}</td>
          <td>{row.text}</td>
        </tr>
      ))}
    </>
  );
}

// The paper form keeps empty ruled lines; so does this one.
function BlankRows({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <tr key={i} aria-hidden="true">
          <td />
          <td />
          <td />
        </tr>
      ))}
    </>
  );
}

const A4_WIDTH = 794;

/** Zooms an A4-wide form down to the available width (never up), so on a
 *  phone the 履歴書 looks like the paper form instead of a squeezed grid. */
function FitToWidth({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () =>
      el.style.setProperty('--jp-zoom', String(Math.min(1, el.clientWidth / A4_WIDTH)));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="jp-fit">
      {children}
    </div>
  );
}

function Rirekisho() {
  return (
    <article className="jp-sheet" aria-label="履歴書">
      <header className="jp-sheet__head">
        <h1 className="jp-sheet__title">履 歴 書</h1>
        <span className="jp-sheet__date">{asOf}</span>
      </header>

      <div className="jp-identity">
        <table className="jp-table">
          <tbody>
            <tr className="jp-row--furi">
              <th>フリガナ</th>
              <td colSpan={3}>{r.furigana}</td>
            </tr>
            <tr className="jp-row--name">
              <th>氏{'\u3000'}名</th>
              <td colSpan={3}>{r.name}</td>
            </tr>
            <tr>
              <th>生年月日</th>
              <td>{r.birth}</td>
              <th className="jp-th--narrow">性別</th>
              <td className="jp-center">{r.gender}</td>
            </tr>
            <tr>
              <th>E-MAIL</th>
              <td colSpan={3}>
                <a href={`mailto:${r.email}`}>{r.email}</a>
              </td>
            </tr>
            <tr>
              <th>国{'\u3000'}籍</th>
              <td>{r.nationality}</td>
              <th className="jp-th--narrow">在留資格</th>
              <td className="jp-center">{r.visa}</td>
            </tr>
          </tbody>
        </table>
        <figure className="jp-photo">
          <img src={profileImage} alt="証明写真" />
        </figure>
      </div>

      <table className="jp-table jp-address">
        <tbody>
          <tr className="jp-row--furi">
            <td>
              <small>フリガナ</small>
              {r.addressFurigana}
            </td>
            <td className="jp-address__phone">
              <small>電話</small>
            </td>
          </tr>
          <tr>
            <td>
              <small>現住所</small>
              <div className="jp-address__line">{r.address}</div>
            </td>
            <td className="jp-address__phone">
              <small>携帯電話</small>
              <div>{r.mobile}</div>
            </td>
          </tr>
        </tbody>
      </table>

      <table className="jp-table jp-history">
        <colgroup>
          <col className="jp-col--y" />
          <col className="jp-col--m" />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th>西暦</th>
            <th>月</th>
            <th>学歴・職歴</th>
          </tr>
        </thead>
        <tbody>
          <HistoryRows heading="学歴" rows={r.education} />
          <BlankRows count={1} />
          <HistoryRows heading="職歴" rows={r.work} />
          <tr>
            <td />
            <td />
            <td className="jp-right">以上</td>
          </tr>
          <BlankRows count={3} />
        </tbody>
      </table>

      <table className="jp-table jp-history jp-page-break">
        <colgroup>
          <col className="jp-col--y" />
          <col className="jp-col--m" />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th>西暦</th>
            <th>月</th>
            <th>資格・免許</th>
          </tr>
        </thead>
        <tbody>
          {r.licenses.map((row, i) => (
            <tr key={i}>
              <td className="jp-center">{row.y}</td>
              <td className="jp-center">{row.m}</td>
              <td>{row.text}</td>
            </tr>
          ))}
          <BlankRows count={3} />
        </tbody>
      </table>

      <section className="jp-box">
        <h2>専門分野／語学スキル／PC スキル</h2>
        {r.skills.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>
      <section className="jp-box">
        <h2>自己 PR（自分の強み）</h2>
        {r.selfPr.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>
      <section className="jp-box">
        <h2>志望動機</h2>
        {r.motivation.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>

      <table className="jp-table jp-station">
        <thead>
          <tr>
            <th>最寄り駅</th>
            <th>配偶者</th>
            <th>扶養家族</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="jp-center">{r.station}</td>
            <td className="jp-center">{r.spouse}</td>
            <td className="jp-center">{r.dependents}</td>
          </tr>
        </tbody>
      </table>

      <section className="jp-box">
        <h2>本人希望欄</h2>
        {r.wishes.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>
    </article>
  );
}

function Shokumu() {
  return (
    <article className="jp-sheet jp-sheet--doc" aria-label="職務経歴書">
      <header className="jp-doc__head">
        <h1 className="jp-sheet__title">職務経歴書</h1>
        <p>{asOf}</p>
        <p>氏名：{s.name}</p>
      </header>

      <h2 className="jp-doc__h">■職務要約</h2>
      {s.summary.map((line) => (
        <p key={line}>{line}</p>
      ))}

      <h2 className="jp-doc__h">■職務経歴</h2>
      {s.companies.map((c) => (
        <div key={c.name} className="jp-doc__company">
          <p className="jp-doc__company-name">
            【{c.name}】{c.period}
          </p>
          {c.business && <p>{c.business}</p>}
          {c.roles.map((role) => (
            <div key={role.title} className="jp-doc__role">
              <p className="jp-doc__role-title">
                {role.period && <span>{role.period}</span>} {role.title}
              </p>
              <ul>
                {role.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}

      <h2 className="jp-doc__h">■個人開発</h2>
      <ul>
        {s.personal.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="jp-doc__links">
        ポートフォリオ：<a href="https://ramazandogna.com">ramazandogna.com</a>{'\u3000'}GitHub：
        <a href="https://github.com/ramazandogna">github.com/ramazandogna</a>
      </p>

      <h2 className="jp-doc__h">■スキル・語学</h2>
      <dl className="jp-doc__skills">
        {s.skills.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <h2 className="jp-doc__h">■自己 PR</h2>
      <p>{s.selfPr}</p>

      <p className="jp-right">以上</p>
    </article>
  );
}

// Japanese mode swaps the whole page for the two documents a Japanese employer
// expects, laid out like the paper forms and printable to A4.
export default function JapaneseResume() {
  const [doc, setDoc] = useState<Doc>('rirekisho');

  return (
    <div className="jp-page" lang="ja">
      <div className="jp-toolbar" role="tablist" aria-label="書類">
        <button
          type="button"
          role="tab"
          aria-selected={doc === 'rirekisho'}
          onClick={() => setDoc('rirekisho')}
        >
          履歴書
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={doc === 'shokumu'}
          onClick={() => setDoc('shokumu')}
        >
          職務経歴書
        </button>
        <button type="button" className="jp-toolbar__print" onClick={() => window.print()}>
          印刷 / PDF
        </button>
      </div>
      <div key={doc} className="jp-flip">
        {doc === 'rirekisho' ? (
          <FitToWidth>
            <Rirekisho />
          </FitToWidth>
        ) : (
          <Shokumu />
        )}
      </div>
    </div>
  );
}
