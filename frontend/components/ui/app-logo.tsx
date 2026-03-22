export const AppLogo = ({
  size = 20,
  palette = ['#d4aaff'],
}: {
  size?: number;
  palette?: string[];
}) => {
  const colors = [
    {
      hue: palette[0],
      opacity: palette.length > 1 ? 1 : 0.2,
    },
    {
      hue: palette[1] || palette[0],
      opacity: palette.length > 1 ? 1 : 0.4,
    },
    {
      hue: palette[2] || palette[0],
      opacity: palette.length > 1 ? 1 : 0.5,
    },
  ];
  
  return (
    <svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">
      <g>
        <path
          stroke="#000"
          strokeWidth="2"
          id="svg_27"
          d="m120.00172,221.66952l-0.35343,-165.95974l-99.31495,-42.0428l10.56542,19.28281l0,188.71861"
          fillOpacity={colors[0].opacity}
          fill={colors[0].hue}
        />
        <path
          stroke="#000"
          strokeWidth="2"
          id="svg_30"
          d="m204.99987,303.16733l-93.12954,0l-79.87033,-80.33258l172.35315,-0.00117"
          fillOpacity={colors[1].opacity}
          fill={colors[1].hue}
        />
        <path
          stroke="#000"
          strokeWidth="2"
          id="svg_31"
          d="m296.75166,15.25001l-93.33499,39.68584l2.47475,247.398l90.85899,-68.4757l0.00126,-218.60815z"
          fillOpacity={colors[2].opacity}
          fill={colors[2].hue}
        />
      </g>
    </svg>
  );
};
