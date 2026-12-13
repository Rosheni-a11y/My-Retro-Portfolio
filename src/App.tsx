import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, BookOpen, Mountain, X, Menu } from 'lucide-react';
import { achievements, certifications, contacts, education, profile, projects, skills } from './portfolio-data';

type SlideId = 'home' | 'profile' | 'projects' | 'skills' | 'awards' | 'contact';
type SlideLink = { id: SlideId; label: string };
const slides: SlideLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'profile', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'awards', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
const scenes = [
  { name: 'Golden Hour', src: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081127_0992a171-d3c6-4978-8213-0ec5df8b6d63.mp4' },
  { name: 'Still Water', src: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_092026_dd05b805-ea0f-40b2-8c52-332b88502592.mp4' },
  { name: 'Deep Woods', src: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_081042_df7202bf-bd80-4b2b-bbc6-1f09ba2870e9.mp4' },
  { name: 'Quiet Dawn', src: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_080959_4cac5234-3573-464e-a5b7-76b94b8a7d61.mp4' },
];
const sceneBySlide: Record<SlideId, number> = { home: 0, profile: 1, projects: 2, skills: 3, awards: 3, contact: 3 };
const overlayImage = 'https://soft-zoom-63098134.figma.site/_assets/v11/0b4a435b2df2747593c43d7a1c9b4578f7d8d90c.png';

function App() {
  const [activeSlide, setActiveSlide] = useState<SlideId>('home');
  const [projectIndex, setProjectIndex] = useState(0);
  const [activeScene, setActiveScene] = useState(0);
  const [changingScene, setChangingScene] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [visited, setVisited] = useState<SlideId[]>([]);
  const switchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStart = useRef<number | null>(null);
  const activeIndex = slides.findIndex((slide) => slide.id === activeSlide);
  const featured = projects[projectIndex];

  useEffect(() => () => { if (switchTimer.current) clearTimeout(switchTimer.current); }, []);
  useEffect(() => { setActiveScene(sceneBySlide[activeSlide]); }, [activeSlide]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMenuOpen(false); return; }
      if (menuOpen) return;
      const target = event.target as HTMLElement;
      if (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (event.key === 'ArrowRight' && activeSlide === 'projects' && target.closest('.project-slide')) {
        setProjectIndex((index) => (index + 1) % projects.length);
        return;
      }
      if (event.key === 'ArrowLeft' && activeSlide === 'projects' && target.closest('.project-slide')) {
        setProjectIndex((index) => (index + projects.length - 1) % projects.length);
        return;
      }
      if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); goToIndex(activeIndex + 1); }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); goToIndex(activeIndex - 1); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, activeSlide, menuOpen]);

  const goToIndex = (index: number) => {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    const id = slides[next].id;
    setActiveSlide(id);
    setVisited((list) => list.includes(id) ? list : [...list, id]);
    setMenuOpen(false);
  };
  const goTo = (id: SlideId) => goToIndex(slides.findIndex((slide) => slide.id === id));
  const changeScene = (index: number) => {
    if (changingScene || index === activeScene) return;
    setActiveScene(index);
    setChangingScene(true);
    switchTimer.current = setTimeout(() => setChangingScene(false), 1000);
  };
  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => { touchStart.current = event.touches[0]?.clientX ?? null; };
  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStart.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
    if (Math.abs(delta) > 55) goToIndex(activeIndex + (delta < 0 ? 1 : -1));
    touchStart.current = null;
  };
  const progress = Math.min(100, profile.xp);
  const showSlide = (id: SlideId) => activeSlide === id;

  return (
    <main className="portfolio-shell">
      <div className="scene-stack" aria-hidden="true">
        {scenes.map((scene, index) => <video key={scene.name} className={`scene-video ${activeScene === index ? 'scene-visible' : ''}`} src={scene.src} autoPlay muted loop playsInline preload={index === 0 ? 'auto' : 'metadata'} />)}
      </div>
      <img className="dream-overlay" src={overlayImage} alt="" aria-hidden="true" />
      <div className="scene-shade" aria-hidden="true" />

      <div className="page-content">
        <header className="topbar">
          <button className="identity" type="button" onClick={() => goTo('profile')} aria-label="Open Rosheni's profile">
            <span className="identity-photo"><img src="/profile.png" alt="" /><i>03</i></span>
            <span className="identity-text"><strong>{profile.handle}</strong><small>LVL {String(profile.level).padStart(2, '0')} · AI EXPLORER</small></span>
          </button>
          <nav className="desktop-nav liquid-glass" aria-label="Portfolio sections">
            {slides.slice(0, 5).map(({ id, label }) => <button type="button" key={id} className={`nav-link ${activeSlide === id ? 'nav-link-active' : ''}`} aria-current={activeSlide === id ? 'page' : undefined} onClick={() => goTo(id)}>{label}</button>)}
            <button type="button" className={`nav-link ${activeSlide === 'contact' ? 'nav-link-active' : ''}`} aria-current={activeSlide === 'contact' ? 'page' : undefined} onClick={() => goTo('contact')}>Contact</button>
            <a className="resume-link" href="/ROSHENI_BOLONNE_CV.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={13} /></a>
          </nav>
          <button className="mobile-toggle liquid-glass" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
            <Menu className={`toggle-icon ${menuOpen ? 'toggle-away' : ''}`} size={20} /><X className={`toggle-icon ${menuOpen ? '' : 'toggle-away'}`} size={20} />
          </button>
        </header>

        <div className="slides-viewport" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="slide-track" style={{ transform: `translateX(-${activeIndex * (100 / slides.length)}%)` }}>
            <section className={`content-slide home-slide ${showSlide('home') ? 'content-slide-active' : ''}`} aria-hidden={!showSlide('home')}>
              <div className="hero-main">
                <div className={`hero-copy ${activeScene === 2 ? 'deep-woods' : ''}`}>
                  <div className="level-badge liquid-glass"><span className="badge-star">✦</span><span>LEVEL {String(profile.level).padStart(2, '0')} · AI EXPLORER</span><i /><span>{profile.xp} XP</span></div>
                  <h1>Turning curiosity<br />into <em>neural nets.</em></h1>
                  <p className="hero-role">{profile.title}</p>
                  <p className="hero-tagline">“{profile.tagline}”</p>
                  <div className="hero-actions">
                    <button className="primary-action" type="button" tabIndex={showSlide('home') ? 0 : -1} onClick={() => goTo('projects')}>Explore my quests <ArrowUpRight size={16} /></button>
                    <button className="secondary-action" type="button" tabIndex={showSlide('home') ? 0 : -1} onClick={() => goTo('profile')}><span className="play-symbol">▶</span> Meet Rosheni</button>
                  </div>
                  <div className="xp-block"><div className="xp-label"><span>PLAYER XP</span><span>{progress} / 100</span></div><div className="xp-track"><span style={{ width: `${progress}%` }} /></div></div>
                </div>
                <button className="featured-quest liquid-glass" type="button" tabIndex={showSlide('home') ? 0 : -1} onClick={() => { setProjectIndex(0); goTo('projects'); }}>
                  <span className="quest-topline"><span><i /> MAIN QUEST · FEATURED PROJECT</span><span className="quest-arrow"><ArrowUpRight size={17} /></span></span>
                  <span className="quest-art"><span className="art-halo" /><span className="art-sun" /><span className="art-horizon" /><span className="art-water" /><span className="art-label">LUMORA<br /><small>FIND YOUR FOCUS</small></span><span className="art-meta">01 / 05 QUESTS</span></span>
                  <span className="quest-info"><span><strong>Lumora</strong><small>Mindfulness · Focus · Digital wellbeing</small></span><span className="quest-status">IN PROGRESS</span></span>
                </button>
              </div>
              <section className="hero-skills" aria-label="Areas of focus"><span className="focus-label"><span className="focus-mark" /> AREAS OF FOCUS</span><div className="focus-tags">{profile.tags.slice(0, 4).map((tag) => <button type="button" key={tag} tabIndex={showSlide('home') ? 0 : -1} onClick={() => goTo('skills')}>{tag}</button>)}</div><button className="more-tags" type="button" tabIndex={showSlide('home') ? 0 : -1} onClick={() => goTo('skills')}>+{profile.tags.length - 4} <span>more</span></button></section>
            </section>

            <section className={`content-slide section-slide ${showSlide('profile') ? 'content-slide-active' : ''}`} aria-hidden={!showSlide('profile')}>
              <div className="section-inner about-slide">
                <div className="section-heading"><span className="section-kicker">PLAYER PROFILE · LEVEL {String(profile.level).padStart(2, '0')}</span><h2>About <em>Rosheni.</em></h2><p>{profile.title}</p></div>
                <div className="about-layout"><div className="about-photo"><img src="/profile.png" alt="Rosheni Bolonne" /><span className="photo-level">LVL {profile.level} · {profile.xp} XP</span></div><div className="about-copy"><p>{profile.bio}</p><blockquote>“{profile.tagline}”</blockquote><span className="location-line">{profile.location}</span></div></div>
                <div className="education-row">{education.map((item) => <article key={item.title}><small>{item.period}</small><strong>{item.title}</strong><span>{item.place}</span><i>{item.detail}</i></article>)}</div>
              </div>
            </section>

            <section className={`content-slide section-slide ${showSlide('projects') ? 'content-slide-active' : ''}`} aria-hidden={!showSlide('projects')}>
              <div className="section-inner project-slide">
                <div className="section-heading compact-heading"><span className="section-kicker">QUEST LOG · {projects.length} MISSIONS</span><h2>Projects & <em>quests.</em></h2></div>
                <div className="project-slide-grid"><aside className="project-list" aria-label="Choose a project">{projects.map((project, index) => <button type="button" key={project.id} aria-pressed={projectIndex === index} tabIndex={showSlide('projects') ? 0 : -1} className={`project-list-item ${projectIndex === index ? 'project-list-active' : ''}`} onClick={() => setProjectIndex(index)}><span className="project-index">{String(index + 1).padStart(2, '0')}</span><span><strong>{project.name}</strong><small>{project.sub}</small></span><ArrowUpRight size={14} /></button>)}</aside><article className="project-detail"><span className="project-status"><i /> {featured.status}</span><h3>{featured.name}</h3><p className="project-subtitle">{featured.sub}</p><p className="project-description">{featured.desc}</p><div className="tech-tags">{featured.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>{featured.link ? <a className="project-github" href={featured.link} target="_blank" rel="noreferrer" tabIndex={showSlide('projects') ? 0 : -1}><span>⌘</span> VIEW SOURCE ON GITHUB <ArrowUpRight size={14} /></a> : <span className="project-github project-note">✦ Featured in this portfolio</span>}<div className="project-controls"><button type="button" aria-label="Previous project" tabIndex={showSlide('projects') ? 0 : -1} onClick={() => setProjectIndex((index) => (index + projects.length - 1) % projects.length)}><ArrowLeft size={16} /></button><span>SELECT A QUEST · {String(projectIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><button type="button" aria-label="Next project" tabIndex={showSlide('projects') ? 0 : -1} onClick={() => setProjectIndex((index) => (index + 1) % projects.length)}><ArrowRight size={16} /></button></div></article></div>
              </div>
            </section>

            <section className={`content-slide section-slide ${showSlide('skills') ? 'content-slide-active' : ''}`} aria-hidden={!showSlide('skills')}>
              <div className="section-inner skills-slide"><div className="section-heading compact-heading"><span className="section-kicker">PLAYER LOADOUT · SKILLS</span><h2>The skill <em>tree.</em></h2><p>Experience levels as listed in Rosheni’s portfolio.</p></div><div className="skill-categories">{skills.map((group) => <article className="skill-category" key={group.category}><h3>{group.category}</h3>{group.items.map(([name, score]) => <div className="skill-row" key={name}><span>{name}</span><span className="skill-meter"><i style={{ width: `${score}%` }} /></span><b>{score}</b></div>)}</article>)}</div></div>
            </section>

            <section className={`content-slide section-slide ${showSlide('awards') ? 'content-slide-active' : ''}`} aria-hidden={!showSlide('awards')}>
              <div className="section-inner awards-slide"><div className="section-heading compact-heading"><span className="section-kicker">BADGES · TRAINING</span><h2>Achievements & <em>learning.</em></h2></div><div className="awards-panel-content"><section className="awards-section"><h3><Award size={15} /> BADGES EARNED</h3>{achievements.map((item) => <article className="award-card" key={item.name}><span className={`rarity rarity-${item.rarity.toLowerCase()}`}>{item.rarity}</span><div><strong>{item.name}</strong><p>{item.detail}</p></div></article>)}</section><section className="awards-section"><h3><BookOpen size={15} /> CERTIFICATIONS</h3>{certifications.map((item) => <article className="cert-card" key={item.name}><span className="cert-year">{item.year}</span><div><strong>{item.name}</strong><p>{item.issuer}</p></div></article>)}</section></div></div>
            </section>

            <section className={`content-slide section-slide ${showSlide('contact') ? 'content-slide-active' : ''}`} aria-hidden={!showSlide('contact')}>
              <div className="section-inner contact-slide"><div className="section-heading"><span className="section-kicker">NEXT QUEST · OPEN INVITATION</span><h2>Let’s make<br /><em>something matter.</em></h2><p>Open to connecting, sharing ideas, and building what’s next.</p></div><div className="contact-side"><div className="contact-cards">{contacts.map((contact) => <a className="contact-card" key={contact.label} href={contact.href} target={contact.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><span>{contact.label}</span><strong>{contact.value}</strong><ArrowUpRight size={15} /></a>)}</div><a className="resume-download" href="/ROSHENI_BOLONNE_CV.pdf" target="_blank" rel="noreferrer">OPEN ROSHENI’S RESUME <ArrowUpRight size={14} /></a></div></div>
            </section>
          </div>
        </div>

        <footer className="bottom-bar">
          <div className="scene-control"><span className="scene-control-title"><Mountain size={13} /> PICK YOUR WORLD</span><div className="scene-switcher" role="group" aria-label="Change the background scene">{scenes.map((scene, index) => <button type="button" key={scene.name} aria-pressed={activeScene === index} className={`scene-choice ${activeScene === index ? 'scene-choice-active' : ''}`} onClick={() => changeScene(index)}>{scene.name}</button>)}</div></div>
          <div className="slide-controls"><button type="button" className="slide-arrow" aria-label="Previous slide" disabled={activeIndex === 0} onClick={() => goToIndex(activeIndex - 1)}><ArrowLeft size={15} /></button><span className="slide-count">{String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')} <i /> {slides[activeIndex].label.toUpperCase()} <small>· {visited.length} VISITED</small></span><button type="button" className="slide-arrow" aria-label="Next slide" disabled={activeIndex === slides.length - 1} onClick={() => goToIndex(activeIndex + 1)}><ArrowRight size={15} /></button></div>
        </footer>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'mobile-menu-open' : ''}`} aria-hidden={!menuOpen}>
        <button className="menu-backdrop" type="button" aria-label="Close menu" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} />
        <nav className="mobile-menu-panel" aria-label="Mobile portfolio navigation">
          {slides.map(({ id, label }, index) => <button type="button" key={id} className="mobile-menu-link" tabIndex={menuOpen ? 0 : -1} style={{ transitionDelay: menuOpen ? `${100 + index * 45}ms` : '0ms' }} onClick={() => goTo(id)}><span>0{index + 1}</span>{label}<ArrowRight size={15} /></button>)}
          <a className="mobile-resume" href="/ROSHENI_BOLONNE_CV.pdf" target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>Download Resume <ArrowUpRight size={16} /></a>
        </nav>
      </div>
    </main>
  );
}

export default App;
