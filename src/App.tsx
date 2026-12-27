import type { CSSProperties } from 'react';

import Terminal from './Terminal';
import desk from './assets/desk.jpg';
import {
  education,
  formatPeriod,
  hobbies,
  jobs,
  languages,
  links,
  profile,
  skills,
  strengths,
  tools,
} from './constants/profile';

import './App.css';

const currentJob = jobs[0];
const thisYear = new Date().getFullYear();

function App() {
  return (
    <div className='page'>
      {/* Roughens the drawn cables so they match the chalky edges of the artwork. */}
      <svg className='defs' aria-hidden='true'>
        <filter id='rough' x='-20%' y='-5%' width='140%' height='110%'>
          <feTurbulence type='fractalNoise' baseFrequency='0.045' numOctaves='3' seed='4' />
          <feDisplacementMap in='SourceGraphic' scale='5' />
        </filter>
      </svg>

      <header className='hero'>
        <div className='hero-panel'>
          <nav aria-label='Page sections'>
            <a href='#experience'>Experience</a>
            <a href='#skills'>Skills</a>
            <a href='#contact'>Contact</a>
          </nav>
          <div className='hero-copy'>
            <h1>
              Keerati <span>Yuonghirun</span>
            </h1>
            <p>
              Full-stack developer and team lead at {currentJob.company}. 10+ years building systems
              with .NET C# and Node.js.
            </p>
            <a className='button' href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>
        </div>
        <div className='hero-art'>
          <img
            src={desk}
            width='1024'
            height='1024'
            fetchPriority='high'
            alt='Illustration of a hooded figure at a desk between two monitors, surrounded by hanging cables'
          />
          <i className='eyelid' />
          <i className='eyelid' />
        </div>
      </header>

      <main>
        <section className='console' id='terminal'>
          <svg
            className='cable-drop'
            viewBox='0 0 100 100'
            preserveAspectRatio='none'
            aria-hidden='true'
          >
            <path d='M0 -1 C 14 18, 78 26, 78 62 L 78 160' vectorEffect='non-scaling-stroke' />
          </svg>
          <h2>Ask the terminal</h2>
          <p className='console-hint'>Type a command, or press a key below the screen.</p>
          <Terminal />
        </section>

        <section className='career' id='experience'>
          <h2>Experience</h2>
          <ol>
            {jobs.map((job) => (
              <li
                key={job.from}
                style={{ '--years': (job.to ?? thisYear) - job.from } as CSSProperties}
              >
                <span className='career-period'>{formatPeriod(job)}</span>
                <div>
                  <h3>{job.company}</h3>
                  <p>{job.title}</p>
                </div>
                {job.summary && (
                  <div className='career-detail'>
                    <p>{job.summary}</p>
                    <p className='career-tools'>{job.tools?.join(', ')}</p>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className='skills' id='skills'>
          <h2>What I build with</h2>
          <dl>
            {skills.map(({ name, detail }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
            <div>
              <dt>Strengths</dt>
              <dd>{strengths.join(', ')}.</dd>
            </div>
          </dl>
          <ul className='tools' aria-label='Tools'>
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </section>

        <section className='life'>
          <h2>Off the clock</h2>
          <dl className='life-hobbies'>
            {hobbies.map(({ name, detail }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <div className='life-side'>
            <h3>Languages</h3>
            <ul>
              {languages.map(({ name, level }) => (
                <li key={name}>
                  {name}, {level.toLowerCase()}
                </li>
              ))}
            </ul>
            <h3>Education</h3>
            <p>
              {education.degree}
              <br />
              {education.school}
            </p>
          </div>
        </section>
      </main>

      <footer className='contact' id='contact'>
        <h2>Say hello</h2>
        <a className='contact-email' href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <ul>
          {links.map(({ label, handle, href }) => (
            <li key={label}>
              <a href={href}>
                {label} <span>{handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}

export default App;
