import type { ReactNode } from 'react';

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
} from './profile';

export interface Command {
  name: string;
  alias: string;
  description: string;
  result: ReactNode;
}

const pairs = (rows: { term: string; value: ReactNode }[]) => (
  <dl className='term-pairs'>
    {rows.map(({ term, value }) => (
      <div key={term}>
        <dt>{term}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

export const commands: Command[] = [
  {
    name: 'Intro',
    alias: 'intro',
    description: 'Learn about me',
    result: (
      <>
        <p>
          Hello! I'm {profile.name}, a software developer who loves creating innovative solutions.
        </p>
        <p>
          Full stack, with expertise in .NET C#, Node.js and web technologies, and 10+ years across
          diverse projects and teams.
        </p>
      </>
    ),
  },
  {
    name: 'Experience',
    alias: 'exp',
    description: 'My professional experience',
    result: pairs(
      jobs.map((job) => ({ term: formatPeriod(job), value: `${job.title}, ${job.company}` })),
    ),
  },
  {
    name: 'Programming',
    alias: 'prog',
    description: 'What I build with',
    result: (
      <>
        {pairs(skills.map(({ name, detail }) => ({ term: name, value: detail })))}
        <p>Tools: {tools.join(', ')} and more.</p>
      </>
    ),
  },
  {
    name: 'Strengths',
    alias: 'strong',
    description: 'My strong skills',
    result: <p>{strengths.join(', ')}.</p>,
  },
  {
    name: 'Education',
    alias: 'edu',
    description: 'My educational background',
    result: (
      <p>
        {education.degree}, {education.school}. GPA {education.gpa}.
      </p>
    ),
  },
  {
    name: 'Languages',
    alias: 'lang',
    description: 'Languages I speak',
    result: pairs(languages.map(({ name, level }) => ({ term: name, value: level }))),
  },
  {
    name: 'Hobbies',
    alias: 'hob',
    description: 'What I do off the clock',
    result: pairs(hobbies.map(({ name, detail }) => ({ term: name, value: detail }))),
  },
  {
    name: 'Contact',
    alias: 'contact',
    description: 'How to reach me',
    result: pairs([
      { term: 'Email', value: <a href={`mailto:${profile.email}`}>{profile.email}</a> },
      ...links.map(({ label, handle, href }) => ({
        term: label,
        value: <a href={href}>{handle}</a>,
      })),
    ]),
  },
];

export const helpResult = pairs([
  ...commands.map(({ alias, description }) => ({ term: alias, value: description })),
  { term: 'help', value: 'Show this list' },
  { term: 'clear', value: 'Clear the screen' },
  { term: '???', value: 'A few more are hidden. Start with sudo hire-me' },
]);
