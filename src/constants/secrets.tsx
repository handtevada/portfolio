import type { ReactNode } from 'react';

import { profile } from './profile';

export type Mood = 'happy' | 'wary' | 'shocked' | 'sleepy';

export interface Secret {
  output: ReactNode;
  mood: Mood;
}

const CUP = `   ( (
    ) )
  ........
  |      |]
  \\      /
   \`----'`;

const secrets: Record<string, Secret> = {
  'sudo hire-me': {
    mood: 'happy',
    output: (
      <>
        <p>Permission granted. Excellent decision.</p>
        <p>
          Last step:{' '}
          <a href={`mailto:${profile.email}?subject=${encodeURIComponent('sudo hire-me')}`}>
            send the email
          </a>
          .
        </p>
      </>
    ),
  },
  'hire-me': {
    mood: 'wary',
    output: (
      <p>
        Permission denied. Try <strong>sudo hire-me</strong>.
      </p>
    ),
  },
  coffee: {
    mood: 'happy',
    output: (
      <>
        <pre aria-hidden='true'>{CUP}</pre>
        <p>Coffee is ready. Compiling can wait.</p>
      </>
    ),
  },
  sleep: { mood: 'sleepy', output: <p>Zzz… run any command to wake me up.</p> },
  whoami: { mood: 'wary', output: <p>guest. The better question is who is under the hood.</p> },
  exit: {
    mood: 'shocked',
    output: (
      <p>
        Leaving already? Run <strong>contact</strong> first.
      </p>
    ),
  },
};

/** Commands that aren't on the keys. Expects lower-case input with single spaces. */
export const findSecret = (input: string): Secret | undefined => {
  if (Object.hasOwn(secrets, input)) return secrets[input];
  if (/^(sudo )?rm\b/.test(input)) {
    return {
      mood: 'shocked',
      output: <p>Deleting portfolio… just kidding. Please don't do that in production.</p>,
    };
  }
  if (/^sudo\b/.test(input)) {
    return { mood: 'wary', output: <p>Nice try. This incident will be reported.</p> };
  }
  return undefined;
};
