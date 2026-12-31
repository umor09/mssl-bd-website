// Front panels of rack equipment, drawn at a shared width so they stack in one cabinet.
const range = (n) => Array.from({ length: n }, (_, i) => i)
const Led = ({ x, y, hot, i = 0 }) => (
  <rect className="led" x={x} y={y} width="5" height="5" fill={hot ? '#ff5b3a' : '#7fe0d0'} style={{ animationDelay: `${(i * 0.37) % 2.6}s` }} />
)

const art = {
  firewall: {
    h: 46,
    body: (
      <>
        <rect x="26" y="12" width="74" height="22" rx="2" fill="#0a2a31" />
        <path d="M32 23h12l4-6 6 12 5-9 4 3h30" fill="none" stroke="#7fe0d0" strokeWidth="2" />
        {range(8).map((i) => <rect key={i} x={190 + i * 23} y="15" width="17" height="16" rx="1" fill="#0a2a31" />)}
        {range(3).map((i) => <Led key={i} i={i * 3} x={120 + i * 14} y={20} hot={i === 0} />)}
      </>
    ),
  },
  switch: {
    h: 46,
    body: (
      <>
        {range(24).map((i) => (
          <g key={i}>
            <rect x={28 + (i % 12) * 23 + (i % 12 > 5 ? 10 : 0)} y={i < 12 ? 6 : 25} width="18" height="14" rx="1" fill="#0a2a31" />
            {i % 5 !== 3 && <Led i={i} x={34 + (i % 12) * 23 + (i % 12 > 5 ? 10 : 0)} y={i < 12 ? 8 : 34} />}
          </g>
        ))}
        {range(3).map((i) => <rect key={i} x={326 + i * 18} y="14" width="13" height="18" fill="#0a2a31" />)}
      </>
    ),
  },
  server: {
    h: 78,
    body: (
      <>
        {range(8).map((i) => (
          <g key={i}>
            <rect x={28 + (i % 4) * 72} y={i < 4 ? 9 : 41} width="67" height="28" rx="2" fill="#175866" />
            <path d={`M${34 + (i % 4) * 72} ${i < 4 ? 30 : 62}h42`} stroke="#0a2a31" strokeWidth="4" />
            <Led i={i * 2} x={83 + (i % 4) * 72} y={i < 4 ? 14 : 46} />
          </g>
        ))}
        <rect x="324" y="9" width="50" height="60" rx="2" fill="#0a2a31" />
        <circle cx="349" cy="28" r="8" fill="none" stroke="#7fe0d0" strokeWidth="2" />
        <Led x={340} y={52} i={1} /><Led x={352} y={52} hot i={4} />
      </>
    ),
  },
  storage: {
    h: 92,
    body: (
      <>
        {range(24).map((i) => (
          <g key={i}>
            <rect x={27 + i * 14.5} y="10" width="12" height="72" rx="1" fill={i % 2 ? '#1b6575' : '#175866'} />
            <rect x={30 + i * 14.5} y="26" width="6" height="42" fill="#0a2a31" />
            <Led i={i * 5} x={30.5 + i * 14.5} y={15} />
          </g>
        ))}
      </>
    ),
  },
  ups: {
    h: 78,
    body: (
      <>
        {range(9).map((i) => <path key={i} d={`M${30 + i * 12} 12l-6 54`} stroke="#0a2a31" strokeWidth="5" />)}
        <rect x="150" y="14" width="104" height="50" rx="3" fill="#0a2a31" />
        {range(5).map((i) => <rect key={i} x={161 + i * 17} y="28" width="12" height="22" fill={i < 4 ? '#7fe0d0' : '#175866'} />)}
        {range(9).map((i) => <path key={i} d={`M${280 + i * 12} 12l-6 54`} stroke="#0a2a31" strokeWidth="5" />)}
      </>
    ),
  },
}

export default function Faceplate({ kind }) {
  const { h, body } = art[kind]
  return (
    <svg className="plate" viewBox={`0 0 400 ${h}`} aria-hidden="true">
      <rect width="400" height={h - 2} fill="#23798a" />
      <path d="M0 1h400" stroke="#4fa9b8" strokeWidth="2" />
      <path d={`M0 ${h - 4}h400`} stroke="#0f444f" strokeWidth="4" />
      {[8, 392].map((x) => [10, h - 14].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#0a2a31" />))}
      {body}
    </svg>
  )
}
