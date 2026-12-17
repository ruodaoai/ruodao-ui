export function LayersArt() {
  return (
    <svg className="layers-art" aria-hidden="true" viewBox="0 0 620 268" fill="none">
      <defs>
        <linearGradient id="blue" x1=".12" y1=".1" x2=".86" y2=".93">
          <stop stopColor="#b7d7ff" />
          <stop offset=".34" stopColor="#7395ff" />
          <stop offset=".76" stopColor="#5349f6" />
          <stop offset="1" stopColor="#8964ff" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#95b3ff" />
          <stop offset=".13" stopColor="#7475fc" />
          <stop offset=".56" stopColor="#3730d4" />
          <stop offset=".7" stopColor="#746bff" />
          <stop offset="1" stopColor="#4c38e5" />
        </linearGradient>
        <linearGradient id="fog" x2=".9" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".55" stopColor="#f6faff" />
          <stop offset="1" stopColor="#b7c8ff" />
        </linearGradient>
        <linearGradient id="ice" x1=".15" y1="0" x2=".7" y2="1">
          <stop stopColor="#fcffff" />
          <stop offset="1" stopColor="#d1e0ff" stopOpacity=".65" />
        </linearGradient>
        <linearGradient id="iceedge">
          <stop stopColor="#9ebdff" />
          <stop offset=".1" stopColor="#e1ebff" />
          <stop offset=".45" stopColor="#a4b6fc" />
          <stop offset=".61" stopColor="#fff" />
          <stop offset="1" stopColor="#ac9ffe" />
        </linearGradient>
        <linearGradient id="pointer" x1="0" y1="0" x2="1" y2=".9">
          <stop stopColor="#90beff" />
          <stop offset=".44" stopColor="#5562ff" />
          <stop offset="1" stopColor="#3f15ec" />
        </linearGradient>
        <filter id="shade" x="-60%" y="-70%" width="230%" height="280%">
          <feGaussianBlur stdDeviation="13" />
        </filter>
        <filter id="lift" x="-60%" y="-60%" width="220%" height="250%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#5550cd" floodOpacity=".24" />
        </filter>
        <path
          id="slab"
          d="M184 101Q164 90 184 80L305 22Q325 12 346 20L495 73Q517 82 496 93L376 154Q357 164 335 156Z"
        />
        <path
          id="side"
          d="M174 90V100Q174 106 185 110L335 166Q357 174 376 164L496 103Q506 98 506 93V83L357 145Z"
        />
        <path id="plus" d="M-6 0H6M0 -6V6" stroke="#8596fb" strokeWidth="1.6" />
        <path id="arrow" d="M0 0Q-2 -6 4 -4L68 18Q75 21 68 25L42 36 29 63Q26 70 23 63Z" />
      </defs>
      <g stroke="#91a6fc" strokeDasharray="4 5" opacity=".83">
        <path d="m28 171 289-142q13-7 27-2l229 83M119 175l182 67q18 7 34-1L591 116M164 78l-65-25M441 203l69 25" />
        <path d="M197 72v116M468 55v104M349 173v72M177 75l188 70 172-83" />
      </g>
      {[
        [60, 154],
        [119, 73],
        [125, 173],
        [523, 212],
        [567, 122],
        [464, 29],
        [213, 215],
        [330, 242],
      ].map(([x, y], i) => (
        <use key={i} href="#plus" x={x} y={y} />
      ))}
      <use href="#slab" y="95" fill="#655ff5" opacity=".23" filter="url(#shade)" />
      <g transform="translate(0 75)">
        <use href="#side" fill="url(#edge)" />
        <use href="#slab" fill="url(#blue)" stroke="#b6c7ff" strokeWidth="2" />
        <use
          href="#slab"
          transform="translate(23 6) scale(.93)"
          stroke="white"
          strokeOpacity=".44"
          strokeWidth="1.4"
        />
      </g>
      <g transform="translate(0 39)">
        <use href="#side" fill="url(#iceedge)" />
        <use href="#slab" fill="url(#ice)" stroke="white" strokeWidth="2" />
        <use href="#slab" transform="translate(23 6) scale(.93)" stroke="white" strokeWidth="1.4" />
      </g>
      <g transform="translate(0 2)">
        <use href="#side" fill="url(#iceedge)" />
        <use href="#slab" fill="url(#fog)" stroke="white" strokeWidth="2.5" />
        <g transform="matrix(.98 .354 -.935 .462 324 23)">
          <rect
            x="5"
            y="4"
            width="177"
            height="144"
            rx="13"
            fill="white"
            fillOpacity=".83"
            stroke="#b4ccff"
            strokeWidth="1.2"
          />
          <circle cx="19" cy="17" r="4" fill="#6177ff" />
          <circle cx="32" cy="17" r="4" fill="#98b1ff" />
          <circle cx="45" cy="17" r="4" fill="#bcd4ff" />
          <path d="M6 29H181" stroke="#bfcfff" strokeWidth="1.5" />
          <rect x="16" y="39" width="45" height="95" rx="6" fill="url(#blue)" />
          <path
            d="M26 55H50M26 68H43M26 81H48"
            stroke="#fff"
            strokeOpacity=".84"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <rect x="71" y="39" width="99" height="52" rx="6" fill="#dbe5ff" />
          <path d="m79 77 18-14q5-4 10-2l16 6q5 2 9-1l29-17v33H79" fill="#b9cbff" />
          <path
            d="m79 77 18-14q5-4 10-2l16 6q5 2 9-1l29-17"
            stroke="#637aff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="71" y="102" width="45" height="32" rx="5" fill="#c6d6ff" />
          <rect x="124" y="102" width="46" height="32" rx="5" fill="#aabdff" />
        </g>
      </g>
      <g transform="translate(130 98) rotate(-12)" filter="url(#lift)">
        <rect x="-40" y="-18" width="85" height="41" rx="21" fill="#95a0fd" />
        <rect
          x="-40"
          y="-22"
          width="85"
          height="41"
          rx="21"
          fill="url(#blue)"
          stroke="#fff"
          strokeWidth="1.6"
        />
        <circle cx="23" cy="-1.5" r="16" fill="url(#fog)" />
      </g>
      <g transform="translate(502 44) rotate(12)" filter="url(#lift)">
        <rect x="-34" y="-29" width="68" height="63" rx="16" fill="url(#iceedge)" />
        <rect
          x="-34"
          y="-34"
          width="68"
          height="63"
          rx="16"
          fill="url(#fog)"
          stroke="white"
          strokeWidth="2"
        />
        <path
          d="m-12-11-10 9 10 9m24-18 10 9-10 9M5-17-5 13"
          stroke="#6364f9"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g transform="translate(430 132) rotate(4)" filter="url(#lift)">
        <use href="#arrow" x="-4" y="6" fill="#3521c4" />
        <use href="#arrow" fill="url(#pointer)" stroke="white" strokeWidth="3" />
      </g>
      <g fill="#8ba3ff">
        <circle cx="185" cy="37" r="3.5" />
        <circle cx="562" cy="167" r="3.5" />
        <circle cx="86" cy="201" r="3.5" />
      </g>
    </svg>
  )
}
