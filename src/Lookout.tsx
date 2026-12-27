import type { Mood } from './constants/secrets';

const faces: Record<Mood, { eyes: string; mouth: string }> = {
  happy: { eyes: 'M44 73 q7 -9 14 0 M82 73 q7 -9 14 0', mouth: 'M59 101 q11 11 22 0' },
  wary: { eyes: 'M44 69 l14 4 M82 73 l14 -4', mouth: 'M61 105 h18' },
  shocked: { eyes: 'M51 66 v9 M89 66 v9', mouth: 'M67 103 a3 4 0 1 0 6 0 a3 4 0 1 0 -6 0' },
  sleepy: { eyes: 'M44 73 h14 M82 73 h14', mouth: 'M64 105 h9' },
};

/** The figure from the artwork, popping up behind the terminal to react to a command. */
function Lookout({ mood }: { mood: Mood | null }) {
  return (
    <svg className='lookout' data-mood={mood ?? undefined} viewBox='0 0 140 170' aria-hidden='true'>
      <g filter='url(#rough)'>
        <path
          className='lookout-hoodie'
          d='M70 6 C 84 6, 126 58, 126 84 C 126 104, 116 116, 112 122 C 130 128, 138 144, 138 170 H 2 C 2 144, 10 128, 28 122 C 24 116, 14 104, 14 84 C 14 58, 56 6, 70 6 Z'
        />
        <path
          className='lookout-shade'
          d='M70 42 C 92 42, 118 70, 118 82 C 118 100, 84 142, 70 156 C 56 142, 22 100, 22 82 C 22 70, 48 42, 70 42 Z'
        />
        <path
          className='lookout-skin'
          d='M43 89 H 97 C 94 110, 82 121, 70 121 C 58 121, 46 110, 43 89 Z'
        />
      </g>
      {mood && (
        <>
          <path className='lookout-eyes' d={faces[mood].eyes} />
          <path className='lookout-mouth' d={faces[mood].mouth} />
        </>
      )}
    </svg>
  );
}

export default Lookout;
