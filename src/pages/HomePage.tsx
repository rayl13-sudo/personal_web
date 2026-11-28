import { Link } from 'react-router'
import { HomeScene } from '../components/HomeSceneDissolve'
import { SplitFlapText } from '../components/SplitFlapText'
import { TagList } from '../components/TagList'
import { peterParker } from '../data/portfolio'
import { HomeWork } from './HomeWork'
import './HomePage.css'

function HomeHero() {
  return (
    <section className="home-hero" aria-labelledby="hero-title">
      <div className="home-hero__copy">
        <p className="home-kicker">Software engineering & AI research</p>
        <h1 id="hero-title">
          <span className="home-hero__greeting">Hi, I’m</span>{' '}
          <SplitFlapText text="Ray Li" />
        </h1>
        <p className="home-hero__subtitle">Computer Science Student at UC Irvine.</p>
        <p>I’m interested in building useful software and understanding how AI systems behave. My work spans full-stack development, data pipelines, and LLM monitoring research.</p>
        <div className="button-row">
          <Link className="button button-primary" to="/projects">View Projects <span aria-hidden="true">↗</span></Link>
          <Link className="button button-secondary" to="/resume">View Resume</Link>
        </div>
      </div>
      <div className="home-hero__side">
        <div className="home-hero__art" aria-hidden="true">
          <i className="home-orbit home-orbit--high" />
          <i className="home-orbit home-orbit--low" />
          <i className="home-orbit__core" />
          <i className="home-orbit__moon" />
          <i className="home-orbit__spark" />
        </div>
        <aside className="home-hero__note" aria-label="Education and opportunities">
          <span className="home-kicker">At a glance</span>
          <h2>UC Irvine</h2>
          <p>B.S. Computer Science<br />Expected June 2029</p>
          <p>Seeking Software Engineering and AI internships.</p>
          <Link className="text-link" to="/about">More about me <span aria-hidden="true">→</span></Link>
        </aside>
      </div>
    </section>
  )
}

function HomeFeaturedProject() {
  return (
    <section className="home-feature" aria-labelledby="home-feature-title">
      <p className="home-kicker">Featured project</p>
      <h2 id="home-feature-title" className="home-display">{peterParker.title}</h2>
      <div className="home-feature__body">
        <figure className="home-feature__figure">
          <div className="home-feature__image">
            <img className="home-feature__map" src="/peterparker-campus-map.png" alt="Illustrated map of UC Irvine around Aldrich Park with campus parking areas highlighted." width="1440" height="920" />
            <img className="home-feature__mascot" src="/peterparker-mascot.png" alt="" width="480" height="480" />
          </div>
          <figcaption>Campus map illustration · Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></figcaption>
        </figure>
        <div className="home-feature__details">
          <h3>{peterParker.subtitle}</h3>
          <p>{peterParker.description}</p>
          <TagList items={peterParker.technologies} />
          <div className="button-row">
            <Link className="button button-primary" to={peterParker.to} aria-label="View PeterParker details">View Details <span aria-hidden="true">↗</span></Link>
            <a className="text-link" href={peterParker.repositoryUrl}>GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <HomeScene tone="hero"><HomeHero /></HomeScene>
      <HomeScene tone="work"><HomeWork /></HomeScene>
      <HomeScene tone="project"><HomeFeaturedProject /></HomeScene>
    </>
  )
}
