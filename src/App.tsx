import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, Clock, Download, Github, GraduationCap, Mail, MapPin, Phone, RotateCcw, ScrollText, Sparkles, Wrench, X } from 'lucide-react';
import { achievements, certifications, contacts, education, profile, projects, skills } from './portfolio-data';
import type { Project } from './portfolio-data';

type StopId = 'about' | 'experience' | 'projects' | 'skills' | 'achievements' | 'certifications' | 'contact' | 'resume';
type Stop = { id: StopId; name: string; subtitle: string; icon: string; x: number; y: number };
const stops: Stop[] = [
  { id: 'about', name: 'Origin Cove', subtitle: 'Who is the explorer?', icon: '♙', x: 170, y: 49 },
  { id: 'experience', name: 'Workshop Harbor', subtitle: 'A first real-world quest', icon: '⚒', x: 490, y: 76 },
  { id: 'projects', name: "Maker's Grove", subtitle: 'Artifacts built along the way', icon: '⚙', x: 810, y: 41 },
  { id: 'skills', name: "Toolkeeper's Camp", subtitle: "What's in the backpack?", icon: '✦', x: 1130, y: 72 },
  { id: 'achievements', name: 'Hall of Banners', subtitle: 'Rare discoveries', icon: '★', x: 1450, y: 39 },
  { id: 'certifications', name: 'Archive Ruins', subtitle: 'Proof of learning', icon: '◇', x: 1770, y: 70 },
  { id: 'contact', name: 'Message Beacon', subtitle: 'Choose the next quest', icon: '✉', x: 2090, y: 43 },
  { id: 'resume', name: 'The Grand Chest', subtitle: "The explorer's résumé", icon: '♛', x: 2410, y: 72 },
];
const skillRooms = [
  { name: 'AI & Data', categories: ['Data Science & ML', 'AI & NLP'], icon: '✧' },
  { name: 'Build & Develop', categories: ['Frontend', 'Backend'], icon: '⚒' },
  { name: 'Languages', categories: ['Programming Languages'], icon: '⌘' },
  { name: 'Tools & Platforms', categories: ['Databases', 'Tools & DevOps', 'Cloud & Deployment'], icon: '◇' },
];

function App() {
  const [screen, setScreen] = useState<'intro' | 'map' | 'chapter' | 'complete'>('intro');
  const [activeStop, setActiveStop] = useState(0);
  const [playerAt, setPlayerAt] = useState(-1);
  const [visited, setVisited] = useState<number[]>([]);
  const [walking, setWalking] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stop = stops[activeStop];
  const cameraX = playerAt >= 0 && playerAt !== activeStop ? (stops[playerAt].x + stop.x) / 2 : stop.x;
  const explorer = playerAt >= 0 ? stops[playerAt] : { x: 60, y: 75 };

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (screen === 'map' && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); discover(activeStop); }
      if (screen === 'chapter' && event.key === 'Escape') { setSelectedProject(null); setScreen('map'); }
      if (screen === 'complete' && event.key.toLowerCase() === 'r') restart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function discover(index: number) {
    if (screen !== 'map' || walking) return;
    const found = visited.includes(index);
    if (!found && index !== activeStop) return;
    setActiveStop(index);
    setPlayerAt(index);
    setWalking(true);
    timer.current = setTimeout(() => { setVisited((old) => old.includes(index) ? old : [...old, index]); setWalking(false); setScreen('chapter'); }, 760);
  }
  function continueJourney() {
    setVisited((old) => old.includes(activeStop) ? old : [...old, activeStop]);
    if (activeStop === stops.length - 1) { setScreen('complete'); return; }
    const next = activeStop + 1;
    setActiveStop(next);
    setScreen('map');
  }
  function restart() {
    if (timer.current) clearTimeout(timer.current);
    setVisited([]); setActiveStop(0); setPlayerAt(-1); setSelectedProject(null); setWalking(false); setScreen('intro');
  }

  return <main className="game-shell">
    <header className="game-hud">
      <button className="wordmark" type="button" onClick={restart} aria-label="Restart treasure hunt"><span className="wordmark-gem">{'✦'}</span><span>ROSHENI'S<br /><b>FIELD QUEST</b></span></button>
      <div className="hud-center"><span className="hud-eyebrow">THE LOST PORTFOLIO MAP</span><strong>{visited.filter((index) => index < 7).length} <i>/</i> 7 treasures found</strong><div className="hud-meter"><i style={{ width: `${Math.min(100, visited.filter((index) => index < 7).length / 7 * 100)}%` }} /></div></div>
      <button className="map-chip" type="button" onClick={() => { setSelectedProject(null); setScreen('map'); }}><span>MAP</span><b>{'◉'}</b></button>
    </header>

    <section className={`map-screen ${screen === 'chapter' || screen === 'complete' ? 'map-screen-covered' : ''}`} aria-label="Treasure hunt map">
      <div className="map-topnote"><span className="map-compass">N</span><span>{screen === 'intro' ? "A JOURNEY THROUGH ROSHENI'S WORLD" : walking ? 'YOUR EXPLORER IS ON THE MOVE…' : `NEXT CLUE · ${stop.name.toUpperCase()}`}</span><span className="map-coordinate">MAP 01 · SRI LANKA</span></div>
      <div className="map-window">
        <div className="map-world" style={{ transform: `translateX(calc(50vw - ${cameraX}px))` }}>
          <svg className="map-road" viewBox="0 0 2600 700" preserveAspectRatio="none" aria-hidden="true"><path className="road-shadow" d="M170 343 C320 343 345 536 490 536 S666 287 810 287 S987 508 1130 508 S1307 273 1450 273 S1625 494 1770 494 S1947 301 2090 301 S2266 508 2410 508"/><path className="road-dashes" d="M170 343 C320 343 345 536 490 536 S666 287 810 287 S987 508 1130 508 S1307 273 1450 273 S1625 494 1770 494 S1947 301 2090 301 S2266 508 2410 508"/></svg>
          <div className="map-cloud cloud-a"/><div className="map-cloud cloud-b"/><div className="map-cloud cloud-c"/><div className="map-river"/><div className="map-hill hill-a"/><div className="map-hill hill-b"/><div className="map-hill hill-c"/><div className="map-forest forest-a"><PixelScenery rows={PINE} className="tree-sprite tree-tall"/><PixelScenery rows={BUSH} className="tree-sprite tree-short"/><PixelScenery rows={PINE} className="tree-sprite"/></div><div className="map-forest forest-b"><PixelScenery rows={PINE} className="tree-sprite"/><PixelScenery rows={PINE} className="tree-sprite tree-tall"/><PixelScenery rows={BUSH} className="tree-sprite tree-short"/><PixelScenery rows={PINE} className="tree-sprite"/></div><div className="map-forest forest-c"><PixelScenery rows={BUSH} className="tree-sprite tree-short"/><PixelScenery rows={PINE} className="tree-sprite"/></div><div className="map-flowers flower-a">{'✿ ✿ ✿'}</div><div className="map-flowers flower-b">{'❀ ❀'}</div><div className="map-landmark landmark-a"><PixelScenery rows={HOUSE} className="landmark-sprite"/><small>OLD MILL</small></div><div className="map-landmark landmark-b"><PixelScenery rows={TOWER} className="landmark-sprite landmark-tower"/><small>WATCHTOWER</small></div><div className="map-landmark landmark-c"><PixelScenery rows={HOUSE} className="landmark-sprite"/><small>RUINED ARCHIVE</small></div><div className="map-bridge">{'═══'}</div>
          {stops.map((item, index) => {
            const found = visited.includes(index);
            const available = index === activeStop && screen !== 'intro';
            const locked = !found && !available;
            return <button type="button" key={item.id} className={`map-stop ${available ? 'stop-available' : ''} ${found ? 'stop-found' : ''} ${locked ? 'stop-locked' : ''} ${walking && index === activeStop ? 'stop-being-opened' : ''}`} style={{ left: item.x, top: `${item.y}%` }} disabled={locked || walking} onClick={() => discover(index)} aria-label={`${found ? 'Revisit' : locked ? 'Locked' : 'Discover'} ${item.name}: ${item.subtitle}`}>
              <span className="stop-shadow"/><span className="stop-pin" aria-hidden="true"/><span className="chest-icon">{found ? <Check size={23}/> : locked ? <span className="lock-glyph">{'▣'}</span> : item.icon}</span><span className="stop-name">{item.name}</span><span className="stop-subtitle">{found ? 'TAP TO REVISIT' : locked ? 'LOCKED' : 'TAP TO DISCOVER'}</span>
            </button>;
          })}
          <div className={`pixel-girl ${walking ? 'girl-walking' : ''}`} style={{ left: explorer.x - 35, top: `calc(${explorer.y}% + 49px)` }} aria-label="Rosheni's pixel explorer character"><span className="girl-shadow"/><PixelGirl/></div>
          <div className="map-sea-label sea-one">THE CURIOSITY SEA</div><div className="map-sea-label sea-two">A/L BIOLOGY {'→'} TECH</div>
        </div>
      </div>
      <div className="map-bottom"><div className="map-legend"><span><i className="legend-open"/> NEXT TREASURE</span><span><i className="legend-found"/> DISCOVERED</span><span><i className="legend-locked"/> AHEAD</span></div><div className="map-hint">{screen === 'intro' ? 'PRESS START TO BEGIN YOUR QUEST' : 'FOLLOW THE DOTTED TRAIL · TAP THE GLOWING CHEST'}</div><div className="map-controls"><span>REGION {String(activeStop + 1).padStart(2,'0')} / 08</span></div></div>
      {screen === 'intro' && <div className="intro-overlay"><div className="intro-scroll"><span className="intro-kicker"><Sparkles size={13}/> AN INTERACTIVE PORTFOLIO ADVENTURE</span><h1>A curious mind.<br/><em>A map full of stories.</em></h1><p>Join Rosheni on a pixel-art expedition. Find seven treasures{'—'}each one reveals a chapter of her journey. The final chest holds her r{'é'}sum{'é'}.</p><button type="button" className="game-button game-button-gold" onClick={() => setScreen('map')}>START THE HUNT <ArrowRight size={16}/></button><small>NO DOWNLOAD NEEDED · DESKTOP & MOBILE</small></div><span className="intro-deco deco-a">{'✦'}</span><span className="intro-deco deco-b">{'✧'}</span></div>}
      {walking && <div className="walk-caption" role="status">Rosheni is travelling to {stop.name}{'…'}</div>}
    </section>

    {screen === 'chapter' && <section className="chapter-screen" aria-live="polite"><header className="chapter-top"><span className="chapter-stamp">TREASURE {String(activeStop + 1).padStart(2,'0')} / 08</span><button className="chapter-map-button" type="button" onClick={() => setScreen('map')}><X size={15}/> RETURN TO MAP</button></header><div className="chapter-content"><div className="chapter-title-row"><div className="chapter-gem">{stop.icon}</div><div><span className="chapter-eyebrow">TREASURE UNLOCKED · {stop.name.toUpperCase()}</span><h1>{stop.id === 'resume' ? 'The Grand Treasure' : chapterTitle(stop.id)}</h1><p>{stop.id === 'resume' ? "The complete record of the journey—ready to take with you." : stop.subtitle}</p></div></div><ChapterBody id={stop.id} onOpenProject={setSelectedProject}/><footer className="chapter-footer"><span className="found-note"><Sparkles size={14}/> {stop.id === 'resume' ? 'THE LAST CHEST IS OPEN' : 'TREASURE ADDED TO YOUR JOURNAL'}</span><button className="game-button game-button-gold" type="button" onClick={stop.id === 'resume' ? () => window.open('/ROSHENI_BOLONNE_CV.pdf','_blank','noopener,noreferrer') : continueJourney}>{stop.id === 'resume' ? "OPEN ROSHENI'S RÉSUMÉ" : 'CONTINUE THE JOURNEY'} {stop.id === 'resume' ? <ArrowUpRight size={16}/> : <ArrowRight size={16}/>}</button>{stop.id === 'resume' && <button className="game-button game-button-quiet" type="button" onClick={continueJourney}>FINISH ADVENTURE <Check size={16}/></button>}</footer></div></section>}
    {screen === 'chapter' && selectedProject && <ProjectPage project={selectedProject} onBack={() => setSelectedProject(null)}/>}
    {screen === 'complete' && <section className="complete-screen"><div className="complete-card"><div className="complete-crown">{'♛'}</div><span className="chapter-eyebrow">QUEST COMPLETE · ALL TREASURES FOUND</span><h1>The map was only<br/><em>the beginning.</em></h1><p>Thanks for exploring Rosheni's journey. The r{'é'}sum{'é'} is yours to keep.</p><div className="complete-actions"><a className="game-button game-button-gold" href="/ROSHENI_BOLONNE_CV.pdf" target="_blank" rel="noreferrer">OPEN R{'É'}SUM{'É'} <ArrowUpRight size={16}/></a><button className="game-button game-button-quiet" type="button" onClick={restart}><RotateCcw size={15}/> PLAY AGAIN</button></div></div></section>}
    <footer className="game-footer"><span>ROSHENI BOLONNE <i>{'✦'}</i> PORTFOLIO QUEST</span><span>WANDER WITH CURIOSITY <b>{'—'}</b> BUILD WITH PURPOSE</span></footer>
  </main>;
}

const GIRL_PALETTE: Record<string, string> = {
  h: '#e0b96f', H: '#8e6232', r: '#45291d', R: '#5e3a28', s: '#f4c89c', S: '#dba877',
  e: '#2a1e18', m: '#b9705c', o: '#7f9765', O: '#637a4d', p: '#bb7f41', P: '#8a5a31',
  k: '#56493d', b: '#322e28',
};

const GIRL_BODY = [
  '..............',
  '....hhhhhh....',
  '...hhhhhhhh...',
  '..HHHHHHHHHH..',
  '...rrrrrrrrr..',
  '..Rrrssssssr..',
  '..Rrrsessesr..',
  '..Rrrsssmssr..',
  '..RrrSssssSr..',
  '..Rr..sssss...',
  '..RPoooooooS..',
  '.pPPooooooooS.',
  '.ppPoooOooooS.',
  '.ppPoooOoooos.',
  '.pp.kkkkkkk...',
  '....kkkkkkk...',
];

const GIRL_STRIDE_A = ['....kk..kk....', '....kk..kk....', '...bbb..bbb...', '...bbb..bbb...'];
const GIRL_STRIDE_B = ['...kk....kk...', '...kk....kk...', '..bbb....bbb..', '..bbb....bbb..'];

function spriteRects(rows: string[], palette: Record<string, string>, offsetY = 0) {
  return rows.flatMap((row, y) => [...row].map((ch, x) => {
    const fill = palette[ch];
    return fill ? <rect key={`${x}:${y}`} x={x} y={y + offsetY} width="1" height="1" fill={fill}/> : null;
  }));
}

function PixelGirl() {
  return <svg className="girl-sprite" viewBox="0 0 14 20" shapeRendering="crispEdges" aria-hidden="true">
    {spriteRects(GIRL_BODY, GIRL_PALETTE)}
    <g className="girl-stride-a">{spriteRects(GIRL_STRIDE_A, GIRL_PALETTE, 16)}</g>
    <g className="girl-stride-b">{spriteRects(GIRL_STRIDE_B, GIRL_PALETTE, 16)}</g>
  </svg>;
}

const SCENERY_PALETTE: Record<string, string> = {
  G: '#5d8049', g: '#3f5c36', L: '#6f9152', C: '#6b8d4a', c: '#4a6a3c',
  T: '#7b5531', t: '#5c3f24', r: '#a8633c', R: '#814529', w: '#ead9ae',
  W: '#c7b184', n: '#7fa3b4', d: '#7a5334', S: '#8e8778', b: '#b9ac86',
};

const PINE = [
  '....G....', '...GGg...', '...GGg...', '..GGGGg..', '.GGGGGgg.',
  '...GGg...', '..GGGGg..', '.GGGGGgg.', 'GGGGGGGgg', '....T....',
  '....T....', '...ttt...',
];

const BUSH = [
  '..CCCC...', '.CCCCCCc.', 'CCCCCCCcc', 'CCCCCCCcc', '.CCCCCcc.',
  '..CCccc..', '....T....', '....T....', '...ttt...', '.........',
  '.........', '.........',
];

const HOUSE = [
  '.....r.......', '....rrr......', '...rrrrr.....', '..rrrrrrr....',
  '.rrrrrrrrr...', 'RRRRRRRRRRR..', '.wwwwwwwww...', '.wwnnwwnnw...',
  '.wwnnwwnnw...', '.wwwwwwwww...', '.WwwdddwwW...', '.WwwdddwwW...',
];

const TOWER = [
  '.S.S.S.S.', '.SSSSSSS.', 'bbbbbbbbb', '.SSSSSSS.', '.SnnSnnS.',
  '.SnnSnnS.', '.SSSSSSS.', '.SSSSSSS.', '.SnnSnnS.', '.SnnSnnS.',
  '.SSSSSSS.', '.SSSSSSS.', 'bbbbbbbbb', 'SSSSSSSSS',
];

function PixelScenery({ rows, className }: { rows: string[]; className: string }) {
  return <svg className={className} viewBox={`0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges" aria-hidden="true">
    {spriteRects(rows, SCENERY_PALETTE)}
  </svg>;
}

function chapterTitle(id: StopId) {
  const titles: Record<StopId, string> = { about: "The Explorer's Origin", experience: 'The First Field Mission', projects: 'Artifacts & Inventions', skills: "The Toolkeeper's Pack", achievements: 'The Hall of Banners', certifications: 'The Learning Archive', contact: 'Send a Message', resume: 'The Grand Treasure' };
  return titles[id];
}

function ChapterBody({ id, onOpenProject }: { id: StopId; onOpenProject: (project: Project) => void }) {
  if (id === 'about') return <div className="chapter-columns"><article className="lore-card"><span className="card-label"><MapPin size={13}/> MORATUWA, SRI LANKA</span><p className="about-quote">"{profile.tagline}"</p><p className="lore-copy">{profile.bio}</p></article><section className="chapter-side"><h2><GraduationCap size={17}/> EDUCATION FOUND</h2>{education.map((item) => <article className="data-card" key={item.title}><small>{item.period}</small><strong>{item.title}</strong><span>{item.place}</span><i>{item.detail}</i></article>)}</section></div>;
  if (id === 'experience') return <article className="experience-treasure"><span className="card-label"><BriefcaseBusiness size={13}/> CURRENT QUEST · INTERNSHIP</span><div className="work-stamp">NOW</div><h2>Software Engineering Intern</h2><h3>PeoplesHR</h3><p className="work-duration"><Clock size={13}/> 6-month internship</p><p>Building practical software engineering experience at PeoplesHR alongside my Information Technology degree and Artificial Intelligence specialization.</p><div className="xp-reward">{'✦'} FIELD EXPERIENCE ADDED TO JOURNAL</div></article>;
  if (id === 'projects') return <div className="project-treasure-grid">{projects.map((project, index) => <ProjectTreasure key={project.id} project={project} index={index} onOpen={() => onOpenProject(project)}/>)}</div>;
  if (id === 'skills') return <div className="skill-pack-grid">{skillRooms.map((room) => <article className="skill-pack" key={room.name}><div className="pack-heading"><span>{room.icon}</span><h2>{room.name}</h2></div>{skills.filter((group) => room.categories.includes(group.category)).map((group) => <div className="pack-group" key={group.category}><h3>{group.category}</h3><div className="skill-loot">{group.items.map(([name]) => <span key={name}>{name}</span>)}</div></div>)}</article>)}</div>;
  if (id === 'achievements') return <div className="badge-grid">{achievements.map((item) => <article className="badge-card" key={item.name}><span className="badge-star">{'★'}</span><span className={`rarity rarity-${item.rarity.toLowerCase()}`}>{item.rarity}</span><h2>{item.name}</h2><p>{item.detail}</p></article>)}</div>;
  if (id === 'certifications') return <div className="archive-content"><div className="cert-grid">{certifications.map((item) => <article className="cert-treasure" key={item.name}><span className="cert-seal">{'◇'}</span><small>{item.year}</small><h2>{item.name}</h2><p>{item.issuer}</p></article>)}</div><a className="map-link" href="https://www.linkedin.com/in/roshenibolonne/details/certifications/" target="_blank" rel="noreferrer">VIEW CERTIFICATES ON LINKEDIN <ArrowUpRight size={14}/></a></div>;
  if (id === 'contact') return <div className="contact-treasure"><p>Every good expedition starts with a conversation. Find me here:</p><div className="contact-loot">{contacts.map((contact) => <a key={contact.label} href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><span>{contact.label === 'Email' ? <Mail size={17}/> : contact.label === 'GitHub' ? <Github size={17}/> : contact.label === 'Phone' ? <Phone size={17}/> : <ArrowUpRight size={17}/>}</span><small>{contact.label}</small><strong>{contact.value}</strong><ArrowUpRight className="contact-arrow" size={14}/></a>)}</div></div>;
  return <div className="resume-treasure"><div className="resume-art"><ScrollText size={70}/><Sparkles className="resume-spark" size={20}/></div><div><span className="card-label">FINAL REWARD · PORTABLE COPY</span><h2>Every chapter,<br/>one document.</h2><p>Rosheni's r{'é'}sum{'é'} is the grand treasure at the end of the trail. Open it or save a copy for later.</p><a className="game-button game-button-gold" href="/ROSHENI_BOLONNE_CV.pdf" target="_blank" rel="noreferrer">OPEN R{'É'}SUM{'É'} <ArrowUpRight size={16}/></a></div></div>;
}

function ProjectTreasure({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return <button type="button" className="project-loot" onClick={onOpen} aria-label={`Open full project journal for ${project.name}`}><span className="project-index">ARTIFACT {String(index + 1).padStart(2,'0')}</span><span className="project-cover"><img src={project.cover} alt="" loading="lazy"/><i>{project.status}</i></span><span className="project-heading"><strong>{project.name}</strong><small>{project.sub}</small></span><span className="project-open-cue">OPEN PROJECT JOURNAL <ArrowRight size={14}/></span></button>;
}

function ProjectPage({ project, onBack }: { project: Project; onBack: () => void }) {
  return <section className="project-page" aria-label={`${project.name} project details`}><header className="project-page-top"><button type="button" onClick={onBack}><ArrowRight size={15}/> BACK TO PROJECT TREASURES</button><span>FIELD JOURNAL · {project.id.toUpperCase()}</span></header><div className="project-page-content"><div className="project-page-hero"><div className="project-page-cover"><img src={project.cover} alt={`${project.name} project cover`}/><span>{project.status}</span></div><div className="project-page-title"><span className="chapter-eyebrow">ARTIFACT RECOVERED · {project.sub.toUpperCase()}</span><h1>{project.name}</h1><p>PROJECT {project.id.toUpperCase()} · PORTFOLIO FIELD NOTES</p></div></div><article className="project-journal-card"><span className="card-label"><ScrollText size={14}/> PROJECT DESCRIPTION</span><p>{project.desc}</p>{project.sourceNote && <p className="source-note">{project.sourceNote}</p>}</article><section className="project-tech-card"><h2><Wrench size={16}/> TECH STACK USED</h2>{project.tech.length ? <div className="project-tech-loot">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div> : <p>No technology stack is listed because the repository README was unavailable when reviewed.</p>}</section><div className="project-page-actions">{project.apk && <a className="game-button game-button-gold" href={project.apk.href} download><Download size={16}/> {project.apk.label}</a>}{project.deployment && <a className={`game-button ${project.apk ? 'game-button-quiet' : 'game-button-gold'}`} href={project.deployment} target="_blank" rel="noreferrer">{project.deploymentLabel ?? 'OPEN LIVE DEPLOYMENT'} <ArrowUpRight size={16}/></a>}<a className="game-button game-button-quiet" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> VIEW ON GITHUB <ArrowUpRight size={14}/></a></div></div></section>;
}

export default App;
