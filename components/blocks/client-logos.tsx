// Monochrome inline SVG logos for fictional Northcrest Advisors clients.
// White marks — sit cleanly on the dark hero background.
// All logos are ~28px tall; widths vary naturally by wordmark length.

export const CLIENT_LOGOS = [
  {
    id: 'vertex',
    label: 'Vertex Manufacturing',
    svg: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='130'
        height='28'
        viewBox='0 0 130 28'
        fill='none'
        aria-label='Vertex Manufacturing'
      >
        {/* Triangle mark */}
        <polygon points='14,2 26,24 2,24' stroke='white' strokeWidth='2' fill='none' />
        {/* Wordmark */}
        <text
          x='34'
          y='20'
          fontFamily='system-ui, sans-serif'
          fontSize='13'
          fontWeight='600'
          letterSpacing='0.04em'
          fill='white'
          opacity='0.85'
        >
          VERTEX MFG
        </text>
      </svg>
    ),
  },
  {
    id: 'harbor',
    label: 'Harbor & Co.',
    svg: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='116'
        height='28'
        viewBox='0 0 116 28'
        fill='none'
        aria-label='Harbor & Co.'
      >
        {/* Anchor/arc mark */}
        <path
          d='M14 4 A10 10 0 0 1 24 14 A10 10 0 0 1 4 14 A10 10 0 0 1 14 4Z'
          stroke='white'
          strokeWidth='1.8'
          fill='none'
          opacity='0.9'
        />
        <line x1='14' y1='4' x2='14' y2='24' stroke='white' strokeWidth='1.8' />
        <line x1='8' y1='22' x2='20' y2='22' stroke='white' strokeWidth='1.8' />
        {/* Wordmark */}
        <text
          x='32'
          y='20'
          fontFamily='system-ui, sans-serif'
          fontSize='13'
          fontWeight='600'
          letterSpacing='0.04em'
          fill='white'
          opacity='0.85'
        >
          HARBOR &amp; CO
        </text>
      </svg>
    ),
  },
  {
    id: 'brightline',
    label: 'Brightline',
    svg: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='122'
        height='28'
        viewBox='0 0 122 28'
        fill='none'
        aria-label='Brightline'
      >
        {/* Horizontal speed-line mark */}
        <rect x='2' y='11' width='20' height='2.5' fill='white' opacity='0.9' />
        <rect x='2' y='16' width='14' height='2' fill='white' opacity='0.55' />
        <rect x='2' y='20' width='8' height='1.5' fill='white' opacity='0.3' />
        {/* Wordmark */}
        <text
          x='30'
          y='20'
          fontFamily='system-ui, sans-serif'
          fontSize='13'
          fontWeight='600'
          letterSpacing='0.04em'
          fill='white'
          opacity='0.85'
        >
          BRIGHTLINE
        </text>
      </svg>
    ),
  },
  {
    id: 'ridgeway',
    label: 'Ridgeway Group',
    svg: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='152'
        height='28'
        viewBox='0 0 152 28'
        fill='none'
        aria-label='Ridgeway Group'
      >
        {/* Mountain ridge mark */}
        <polyline
          points='2,24 10,8 18,18 22,12 28,24'
          stroke='white'
          strokeWidth='2'
          fill='none'
          strokeLinejoin='round'
          opacity='0.9'
        />
        {/* Wordmark */}
        <text
          x='36'
          y='20'
          fontFamily='system-ui, sans-serif'
          fontSize='13'
          fontWeight='600'
          letterSpacing='0.04em'
          fill='white'
          opacity='0.85'
        >
          RIDGEWAY GROUP
        </text>
      </svg>
    ),
  },
  {
    id: 'atlas',
    label: 'Atlas Foods',
    svg: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='114'
        height='28'
        viewBox='0 0 114 28'
        fill='none'
        aria-label='Atlas Foods'
      >
        {/* Globe/circle with horizontal band */}
        <circle cx='14' cy='14' r='11' stroke='white' strokeWidth='1.8' fill='none' opacity='0.9' />
        <ellipse cx='14' cy='14' rx='6' ry='11' stroke='white' strokeWidth='1.2' fill='none' opacity='0.5' />
        <line x1='3' y1='14' x2='25' y2='14' stroke='white' strokeWidth='1.2' opacity='0.5' />
        {/* Wordmark */}
        <text
          x='32'
          y='20'
          fontFamily='system-ui, sans-serif'
          fontSize='13'
          fontWeight='600'
          letterSpacing='0.04em'
          fill='white'
          opacity='0.85'
        >
          ATLAS FOODS
        </text>
      </svg>
    ),
  },
  {
    id: 'copperfield',
    label: 'Copperfield',
    svg: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='136'
        height='28'
        viewBox='0 0 136 28'
        fill='none'
        aria-label='Copperfield'
      >
        {/* Hexagon mark */}
        <polygon
          points='14,2 24,8 24,20 14,26 4,20 4,8'
          stroke='white'
          strokeWidth='1.8'
          fill='none'
          opacity='0.9'
        />
        <polygon
          points='14,8 19,11 19,17 14,20 9,17 9,11'
          fill='white'
          opacity='0.35'
        />
        {/* Wordmark */}
        <text
          x='32'
          y='20'
          fontFamily='system-ui, sans-serif'
          fontSize='13'
          fontWeight='600'
          letterSpacing='0.04em'
          fill='white'
          opacity='0.85'
        >
          COPPERFIELD
        </text>
      </svg>
    ),
  },
  {
    id: 'northwind',
    label: 'Northwind Logistics',
    svg: (
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='174'
        height='28'
        viewBox='0 0 174 28'
        fill='none'
        aria-label='Northwind Logistics'
      >
        {/* Compass/arrow mark */}
        <circle cx='14' cy='14' r='11' stroke='white' strokeWidth='1.6' fill='none' opacity='0.7' />
        <polygon points='14,4 17,14 14,12 11,14' fill='white' opacity='0.9' />
        <polygon points='14,24 11,14 14,16 17,14' fill='white' opacity='0.4' />
        {/* Wordmark */}
        <text
          x='32'
          y='20'
          fontFamily='system-ui, sans-serif'
          fontSize='13'
          fontWeight='600'
          letterSpacing='0.04em'
          fill='white'
          opacity='0.85'
        >
          NORTHWIND LOGISTICS
        </text>
      </svg>
    ),
  },
];
