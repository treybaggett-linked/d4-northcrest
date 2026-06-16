// Monochrome inline SVG logos for fictional Northcrest Advisors clients.
// White marks — sit cleanly on the dark hero background.
// All logos are ~28px tall; widths vary naturally by wordmark length.
//
// viewBox width sizing notes (2026-06-16 fix):
//   Each SVG width = icon x-end (~28-30px) + gap (~4px) + wordmark text width
//   + 16px right breathing room. Text width measured as: sum of per-glyph widths
//   for system-ui bold 13px + 0.04em letter-spacing (≈0.52px/char).
//   Wide caps (M,W)=10px, narrow caps (I,J,F,T,L)=7px, standard=9px, space=5px.
//   All previously clipped logos now have ≥16px right margin past text end.

export const CLIENT_LOGOS = [
  {
    id: 'vertex',
    label: 'Vertex Manufacturing',
    svg: (
      // "VERTEX MFG": V(9)+E(8)+R(9)+T(7)+E(8)+X(9)+sp(5)+M(10)+F(7)+G(9) = 81px
      // x=34, text ends ~115px, +16 breathing = 131. Was 130 (fine, keeping at 140 for safety).
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='140'
        height='28'
        viewBox='0 0 140 28'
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
      // "HARBOR & CO": H(9)+A(9)+R(9)+B(9)+O(9)+R(9)+sp(5)+&(10)+sp(5)+C(9)+O(9) = 92px
      // x=32, text ends ~124px, +16 breathing = 140. Was 116 — CLIPPED (short by ~24px).
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='148'
        height='28'
        viewBox='0 0 148 28'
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
      // "BRIGHTLINE": B(9)+R(9)+I(7)+G(9)+H(9)+T(7)+L(7)+I(7)+N(9)+E(8) = 81px
      // x=30, text ends ~111px, +16 breathing = 127. Was 122 (borderline, bumping to 132).
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='132'
        height='28'
        viewBox='0 0 132 28'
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
      // "RIDGEWAY GROUP": R(9)+I(7)+D(9)+G(9)+W(10)+A(9)+Y(9)+sp(5)+G(9)+R(9)+O(9)+U(9)+P(9) = 118px
      // x=36, text ends ~154px, +16 breathing = 170. Was 152 — CLIPPED (short by ~18px).
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='178'
        height='28'
        viewBox='0 0 178 28'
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
      // "ATLAS FOODS": A(9)+T(7)+L(7)+A(9)+S(9)+sp(5)+F(7)+O(9)+O(9)+D(9)+S(9) = 89px
      // x=32, text ends ~121px, +16 breathing = 137. Was 114 — CLIPPED (short by ~23px).
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='144'
        height='28'
        viewBox='0 0 144 28'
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
      // "COPPERFIELD": C(9)+O(9)+P(9)+P(9)+E(8)+R(9)+F(7)+I(7)+E(8)+L(7)+D(9) = 91px
      // x=32, text ends ~123px, +16 breathing = 139. Was 136 (close, bumping to 148).
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='148'
        height='28'
        viewBox='0 0 148 28'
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
      // "NORTHWIND LOGISTICS": N(9)+O(9)+R(9)+T(7)+H(9)+W(10)+I(7)+N(9)+D(9)+sp(5)+
      //   L(7)+O(9)+G(9)+I(7)+S(9)+T(7)+I(7)+C(9)+S(9) = 155px
      // x=32, text ends ~187px, +16 breathing = 203. Was 174 — CLIPPED (short by ~29px).
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='210'
        height='28'
        viewBox='0 0 210 28'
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
