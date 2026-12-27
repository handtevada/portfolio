import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode, SubmitEvent } from 'react';

import Lookout from './Lookout';
import { commands, helpResult } from './constants/commands';
import { findSecret } from './constants/secrets';
import type { Mood } from './constants/secrets';

interface Entry {
  id: number;
  input: string;
  output: ReactNode;
}

const PROMPT = 'portfolio $';
const COMMAND_NAMES = [...commands.map(({ alias }) => alias), 'help', 'clear', 'sudo hire-me'];

const resolve = (input: string): ReactNode => {
  const name = input.toLowerCase();
  if (name === '') return null;
  if (name === 'help') return helpResult;
  return (
    commands.find(({ alias }) => alias === name)?.result ?? (
      <p>
        No command called “{input}”. Type <strong>help</strong> to see what works.
      </p>
    )
  );
};

function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([
    { id: 0, input: 'intro', output: resolve('intro') },
  ]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  // Position in history while browsing with the arrow keys; null means a fresh line.
  const [cursor, setCursor] = useState<number | null>(null);
  const [mood, setMood] = useState<Mood | null>(null);
  const nextId = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);

  // Bring the newest command to the top of the screen so long answers read from the start.
  useEffect(() => {
    const log = logRef.current;
    const last = log?.lastElementChild;
    if (log && last instanceof HTMLElement) log.scrollTop = last.offsetTop;
  }, [entries]);

  const run = (raw: string) => {
    const input = raw.trim();
    setValue('');
    setCursor(null);
    if (input) setHistory((prev) => [...prev, input]);

    const secret = findSecret(input.toLowerCase().replace(/\s+/g, ' '));
    setMood(secret?.mood ?? null);

    if (input.toLowerCase() === 'clear') {
      setEntries([]);
      return;
    }
    const entry = { id: nextId.current++, input, output: secret?.output ?? resolve(input) };
    setEntries((prev) => [...prev, entry]);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp' && history.length > 0) {
      event.preventDefault();
      const next = Math.max(0, (cursor ?? history.length) - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (event.key === 'ArrowDown' && cursor !== null) {
      event.preventDefault();
      const next = cursor + 1;
      setCursor(next < history.length ? next : null);
      setValue(history[next] ?? '');
    } else if (event.key === 'Tab' && !event.shiftKey && value) {
      // Only take over Tab when it completes something, so keyboard users can still leave.
      const match = COMMAND_NAMES.find((name) => name.startsWith(value.toLowerCase()));
      if (match && match !== value) {
        event.preventDefault();
        setValue(match);
      }
    }
  };

  return (
    <div className='terminal-stage'>
      <Lookout mood={mood} />
      <div className='terminal'>
        <div className='terminal-screen'>
          <div
            className='terminal-log'
            ref={logRef}
            role='log'
            aria-label='Terminal output'
            tabIndex={0}
          >
            {entries.map(({ id, input, output }) => (
              <div className='terminal-entry' key={id}>
                <p className='terminal-echo'>
                  <span>{PROMPT}</span> {input}
                </p>
                {output}
              </div>
            ))}
          </div>
          <form className='terminal-form' onSubmit={handleSubmit}>
            <label htmlFor='terminal-input'>{PROMPT}</label>
            <input
              id='terminal-input'
              aria-label='Terminal command'
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                setCursor(null);
              }}
              onKeyDown={handleKeyDown}
              placeholder='help'
              autoCapitalize='none'
              autoComplete='off'
              autoCorrect='off'
              spellCheck={false}
              enterKeyHint='go'
            />
          </form>
        </div>
        <div className='terminal-keys' role='group' aria-label='Run a command'>
          {commands.map(({ alias, name }) => (
            <button key={alias} type='button' onClick={() => run(alias)}>
              {name}
            </button>
          ))}
          <button type='button' onClick={() => run('clear')}>
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default Terminal;
