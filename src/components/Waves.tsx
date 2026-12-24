// Each strand interpolates between two cubic curves of the same ribbon.
export function Waves() {
  return (
    <svg aria-hidden="true" viewBox="0 0 820 680" preserveAspectRatio="none"
      className="pointer-events-none absolute hidden md:block right-0 top-0 h-full w-[45%] 2xl:max-w-[760px]" fill="none">
      <defs>
        <linearGradient id="ink">
          <stop stopColor="#284edc" stopOpacity="0" />
          <stop offset=".24" stopColor="#4365dd" stopOpacity=".64" />
          <stop offset=".62" stopColor="#153ec4" />
          <stop offset="1" stopColor="#092e9e" />
        </linearGradient>
      </defs>
      <g stroke="url(#ink)" strokeWidth="1.25">
        {Array.from({ length: 92 }, (_, i) => {
          const t = i / 91;
          return <path key={i} d={`M0 ${460 - 210*t}
            C${250 + 70*t} ${480 - 320*t} ${310 + 120*t} ${45 + 610*t} ${534 + 95*t} ${205 + 290*t}
            S${785 + 80*t} ${550 - 550*t} 930 ${260 - 220*t}`} />;
        })}
      </g>
    </svg>
  );
}
