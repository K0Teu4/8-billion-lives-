import { useMemo, useState } from "react";
import { ArrowRight, ArrowDownRight, Clock3, MapPin, RotateCcw, Sparkles, Globe2, Check } from "lucide-react";
import { scenarios } from "./engine/scenarios";
import { applyChoice, getCurrentEvent, startSimulation } from "./engine/simulation";
import type { Language, LifeScenario, SimulationSession } from "./engine/types";

const words = {
  en: {
    eyebrow: "A HUMAN-SCALE EXPERIMENT", title: "Somewhere, life is happening.",
    subtitle: "Step into an ordinary day that isn't yours. Small decisions. Real constraints. A life in motion.",
    begin: "Enter this life", note: "ONE DAY · ONE PERSON · A THOUSAND SMALL THINGS",
    how: "A day elsewhere", intro: "You are not playing a hero. You are borrowing someone's Tuesday.",
    yourday: "YOUR DAY, ELSEWHERE", choose: "WHAT DO YOU DO?", continue: "Continue the day",
    finish: "THE DAY IS OVER", restart: "Live this day again", back: "Choose another life",
    ending: "A day is made of choices too small to notice — until you live inside them.",
    money: "Cash", energy: "Energy", pressure: "Time pressure", trust: "Trust",
    step: "MOMENT", language: "RU", select: "CHOOSE A LIFE", selected: "SELECTED",
    profile: "A few things that shape the day", fictional: "FICTIONAL PERSON · GROUNDED SETTING",
    moments: "moments", recap: "THE MOMENTS YOU LIVED", newLife: "Choose another person",
    replay: "Replay this day", live: "LIVE", noteLine: "Your choices shape this version of the day."
  },
  ru: {
    eyebrow: "ЭКСПЕРИМЕНТ О ЧЕЛОВЕЧЕСКОЙ ЖИЗНИ", title: "Где-то прямо сейчас идёт жизнь.",
    subtitle: "Проживи обычный день другого человека. Маленькие решения. Реальные ограничения. Жизнь в движении.",
    begin: "Прожить эту жизнь", note: "ОДИН ДЕНЬ · ОДИН ЧЕЛОВЕК · ТЫСЯЧА МЕЛОЧЕЙ",
    how: "Один день в другом месте", intro: "Ты не играешь героя. Ты проживаешь чей-то обычный вторник.",
    yourday: "ТВОЙ ДЕНЬ В ДРУГОМ МЕСТЕ", choose: "ЧТО БУДЕШЬ ДЕЛАТЬ?", continue: "Продолжить день",
    finish: "ДЕНЬ ЗАВЕРШЁН", restart: "Прожить этот день снова", back: "Выбрать другую жизнь",
    ending: "День складывается из мелочей, которые замечаешь, только оказавшись внутри чужой жизни.",
    money: "Деньги", energy: "Энергия", pressure: "Давление времени", trust: "Доверие",
    step: "МОМЕНТ", language: "EN", select: "ВЫБЕРИ ЖИЗНЬ", selected: "ВЫБРАНО",
    profile: "Что формирует этот день", fictional: "ВЫМЫШЛЕННЫЙ ЧЕЛОВЕК · РЕАЛИСТИЧНЫЙ КОНТЕКСТ",
    moments: "моментов", recap: "МОМЕНТЫ, КОТОРЫЕ ТЫ ПРОЖИЛ", newLife: "Выбрать другого человека",
    replay: "Прожить этот день снова", live: "СЕЙЧАС", noteLine: "Твои решения меняют ход этого дня."
  }
};

const tx = (value: { en: string; ru: string }, lang: Language) => value[lang];

export default function App() {
  const [lang, setLang] = useState<Language>("en");
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [session, setSession] = useState<SimulationSession | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const t = words[lang];
  const scenario = scenarios.find(item => item.id === (session?.scenario.id ?? scenarioId)) ?? scenarios[0];
  const event = useMemo(() => session ? getCurrentEvent(session) : null, [session]);
  const begin = (target: LifeScenario = scenario) => {
    setScenarioId(target.id);
    setSession(startSimulation(target));
    setSelected(null);
  };
  const choose = () => {
    if (!session || !event || !selected) return;
    const choice = event.choices.find(item => item.id === selected);
    if (choice) { setSession(applyChoice(session, choice)); setSelected(null); }
  };
  const progress = session ? Math.min(100, Math.round(session.history.length / session.scenario.moments * 100)) : 0;

  return <main className="shell">
    <nav className="topbar">
      <a className="wordmark" href="#" onClick={e => { e.preventDefault(); setSession(null); }}>
        <span className="mark">8</span><span>BILLION<br/>LIVES</span>
      </a>
      <div className="nav-right"><span className="edition">AN INTERACTIVE HUMAN STORY</span>
        <button className="language" onClick={() => setLang(lang === "en" ? "ru" : "en")}>{t.language}</button>
      </div>
    </nav>

    {!session && <section className="home">
      <div className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><i/>{t.eyebrow}</div>
          <h1>{t.title}</h1>
          <p className="lead">{t.subtitle}</p>
          <div className="micro-note"><span className="line"/>{t.note}</div>
        </div>
        <div className="hero-art" aria-label="Illustrated city at dusk">
          <svg viewBox="0 0 640 520" preserveAspectRatio="xMidYMid slice" role="img">
            <defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#414d43"/><stop offset=".58" stopColor="#b98766"/><stop offset="1" stopColor="#252d26"/></linearGradient><linearGradient id="road" x2="0" y2="1"><stop stopColor="#3a4135"/><stop offset="1" stopColor="#171d19"/></linearGradient></defs>
            <rect width="640" height="520" fill="url(#sky)"/><circle cx="455" cy="145" r="83" fill="#e9c08c" opacity=".85"/>
            <path d="M0 355 65 270 130 315 205 220 278 304 360 245 440 305 515 230 640 325V520H0Z" fill="#515c49"/>
            <path d="M0 375 75 330 155 350 220 280 285 342 360 295 435 345 510 285 640 355V520H0Z" fill="#333e33"/>
            <g fill="#222c25"><path d="M18 520V305h68v215M95 520V270h58v250M164 520V335h79v185M260 520V300h64v220M340 520V345h82v175M442 520V285h65v235M520 520V330h95v190"/></g>
            <g fill="#d7bd85" opacity=".75"><path d="M32 330h9v13h-9zm23 0h9v13h-9zm53-28h8v13h-8zm20 0h8v13h-8zm-20 27h8v13h-8zm91 22h9v13h-9zm25 0h9v13h-9zm49-30h8v13h-8zm23 0h8v13h-8zm84 44h9v13h-9zm25 0h9v13h-9zm72-54h9v13h-9zm24 0h9v13h-9zm70 45h9v13h-9z"/></g>
            <path d="M260 520 350 372h74l216 148Z" fill="url(#road)"/><path d="M384 520 392 390h6l26 130" fill="#d4b77a" opacity=".45"/>
          </svg>
          <div className="art-caption"><span>38°43' N</span><span>09°08' W</span><span>THE WORLD, IN SMALL MOMENTS</span></div>
          <div className="art-index">01 / 08<br/>BILLION</div>
        </div>
        <div className="hero-bottom"><div><span className="bottom-index">01</span><span>{t.how}</span></div><p>{t.intro}</p><ArrowDownRight size={20}/></div>
      </div>

      <section className="life-picker">
        <div className="section-kicker"><span>{t.select}</span><span>0{scenarios.length} STORIES</span></div>
        <div className="scenario-grid">
          {scenarios.map((item, index) => <button key={item.id} className={"scenario-card " + (scenarioId === item.id ? "chosen" : "")} onClick={() => setScenarioId(item.id)}>
            <div className="scenario-top"><span className="scenario-index">0{index + 1}</span><span className="scenario-country">{tx(item.country, lang)}</span></div>
            <div className="scenario-person"><span className="scenario-avatar">{item.initials}</span><span><strong>{tx(item.name, lang)}</strong><small>{item.age} · {tx(item.location, lang)}</small></span></div>
            <p>{tx(item.introduction, lang)}</p>
            <div className="scenario-bottom"><span>{tx(item.occupation, lang)}</span>{scenarioId === item.id ? <Check size={17}/> : <ArrowRight size={17}/>}</div>
          </button>)}
        </div>
        <div className="picker-action"><span>{t.noteLine}</span><button className="primary" onClick={() => begin()}>{t.begin}<ArrowRight size={17}/></button></div>
      </section>
    </section>}

    {session && event && !session.finished && <section className="play">
      <div className="play-heading"><div><div className="eyebrow"><i/>{t.yourday}</div><h2>{tx(scenario.location, lang)}<span className="muted"> / {tx(scenario.country, lang)}</span></h2></div>
        <div className="progress-wrap"><span>{String(session.history.length + 1).padStart(2, "0")} / {String(scenario.moments).padStart(2, "0")}</span><div className="progress"><i style={{ width: progress + "%" }}/></div></div>
      </div>
      <div className="person-strip"><div className="avatar">{scenario.initials}</div><div className="person-info"><strong>{tx(scenario.name, lang)}, {scenario.age}</strong><span>{tx(scenario.occupation, lang)}</span></div><div className="place"><MapPin size={14}/>{tx(scenario.location, lang)}</div></div>
      <div className="play-grid">
        <article className="event-card">
          <div className="event-meta"><span><Clock3 size={14}/>{event.time}</span><span>{t.step} {session.history.length + 1}</span></div>
          <h3>{tx(event.title, lang)}</h3><p className="event-narrative">{tx(event.narrative, lang)}</p>
          {event.detail && <p className="event-detail">{tx(event.detail, lang)}</p>}
          <div className="choice-heading">{t.choose}</div>
          <div className="choices">{event.choices.map((choice, index) => <button key={choice.id} className={"choice " + (selected === choice.id ? "active" : "")} onClick={() => setSelected(choice.id)}>
            <span className="choice-num">0{index + 1}</span><span>{tx(choice.label, lang)}</span><span className="choice-arrow"><ArrowRight size={16}/></span>
          </button>)}</div>
          <button className="primary continue" disabled={!selected} onClick={choose}>{t.continue}<ArrowRight size={17}/></button>
        </article>
        <aside className="status-card"><div className="status-title">TODAY<span>● {t.live}</span></div>
          <Metric label={t.money} value={scenario.currencySymbol + session.state.money} percent={Math.min(100, session.state.money)}/>
          <Metric label={t.energy} value={session.state.energy + "%"} percent={session.state.energy}/>
          <Metric label={t.pressure} value={session.state.timePressure + "%"} percent={session.state.timePressure} inverse/>
          <Metric label={t.trust} value={session.state.trust + "%"} percent={session.state.trust}/>
          <div className="status-foot"><Globe2 size={14}/>{t.fictional}</div>
        </aside>
      </div>
      <div className="under-note"><Sparkles size={14}/>{t.noteLine}</div>
      <div className="context-strip"><span>{t.profile}</span>{scenario.context.map((item, index) => <span key={index}>{tx(item, lang)}</span>)}</div>
    </section>}

    {session?.finished && <section className="ending">
      <div className="eyebrow"><i/>{t.finish}</div>
      <h2>{tx(scenario.name, lang)}<br/><em>{tx(scenario.location, lang)}.</em></h2>
      <p>{t.ending}</p>
      <div className="ending-stats">
        <Metric label={t.money} value={scenario.currencySymbol + session.state.money} percent={Math.min(100, session.state.money)}/>
        <Metric label={t.energy} value={session.state.energy + "%"} percent={session.state.energy}/>
        <Metric label={t.pressure} value={session.state.timePressure + "%"} percent={session.state.timePressure} inverse/>
        <Metric label={t.trust} value={session.state.trust + "%"} percent={session.state.trust}/>
      </div>
      <div className="recap"><div className="recap-title">{t.recap}</div>{session.history.map((item, index) => <div key={item.eventId}><span>0{index + 1}</span><p>{tx(item.consequence, lang)}</p></div>)}</div>
      <button className="primary" onClick={() => begin(scenario)}><RotateCcw size={16}/>{t.replay}</button>
      <button className="text-button" onClick={() => setSession(null)}>{t.newLife}</button>
    </section>}

    <footer><span>8 BILLION LIVES © 2026</span><span>FICTIONAL STORIES · HUMAN REALITIES</span><span>BUILT TO MAKE THE WORLD FEEL CLOSER</span></footer>
  </main>;
}

function Metric({ label, value, percent, inverse = false }: { label: string; value: string; percent: number; inverse?: boolean }) {
  return <div className="metric"><div><span>{label}</span><strong>{value}</strong></div><div className="meter"><i className={inverse ? "inverse" : ""} style={{ width: percent + "%" }}/></div></div>;
}
