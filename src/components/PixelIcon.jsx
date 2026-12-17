const colors = {
  ink: '#1B1033',
  red: '#E3262E',
  yellow: '#FFC72C',
  green: '#5A9E58',
  blue: '#1F4FBF',
  paper: '#FFF8E7',
  white: '#FFFFFF',
  gray: '#AEB8C7',
  skin: '#F3BD83',
}

const artwork = {
  receipt: [
    [8, 2, 16, 2, 'ink'],
    [6, 4, 20, 22, 'ink'],
    [8, 4, 16, 20, 'paper'],
    [8, 4, 16, 4, 'red'],
    [10, 10, 12, 2, 'ink'],
    [10, 14, 8, 2, 'gray'],
    [10, 18, 12, 2, 'gray'],
    [10, 22, 6, 2, 'gray'],
    [10, 8, 4, 2, 'yellow'],
  ],
  abacus: [
    [4, 4, 24, 4, 'ink'],
    [6, 6, 20, 2, 'yellow'],
    [4, 24, 24, 4, 'ink'],
    [6, 24, 20, 2, 'yellow'],
    [8, 8, 2, 16, 'ink'],
    [14, 8, 2, 16, 'ink'],
    [20, 8, 2, 16, 'ink'],
    [6, 12, 20, 2, 'ink'],
    [6, 18, 20, 2, 'ink'],
    [6, 10, 6, 4, 'red'],
    [16, 10, 6, 4, 'blue'],
    [10, 16, 6, 4, 'green'],
    [20, 16, 6, 4, 'yellow'],
  ],
  cart: [
    [4, 6, 4, 2, 'ink'],
    [6, 8, 4, 2, 'ink'],
    [8, 10, 2, 4, 'ink'],
    [10, 12, 18, 2, 'ink'],
    [10, 14, 16, 2, 'ink'],
    [12, 16, 12, 6, 'ink'],
    [12, 16, 10, 2, 'red'],
    [14, 18, 8, 2, 'yellow'],
    [14, 20, 8, 2, 'green'],
    [12, 24, 4, 4, 'ink'],
    [22, 24, 4, 4, 'ink'],
    [14, 26, 2, 2, 'gray'],
    [24, 26, 2, 2, 'gray'],
  ],
  banknote: [
    [4, 8, 24, 16, 'ink'],
    [6, 10, 20, 12, 'green'],
    [8, 12, 16, 8, 'paper'],
    [10, 14, 4, 4, 'yellow'],
    [18, 14, 4, 2, 'ink'],
    [18, 18, 4, 2, 'ink'],
    [6, 12, 2, 2, 'yellow'],
    [24, 18, 2, 2, 'yellow'],
  ],
  customers: [
    [6, 4, 8, 8, 'ink'],
    [18, 4, 8, 8, 'ink'],
    [8, 6, 4, 4, 'skin'],
    [20, 6, 4, 4, 'skin'],
    [4, 14, 12, 12, 'ink'],
    [16, 14, 12, 12, 'ink'],
    [6, 16, 8, 8, 'blue'],
    [18, 16, 8, 8, 'red'],
    [10, 16, 2, 2, 'paper'],
    [22, 16, 2, 2, 'paper'],
  ],
  coin: [
    [10, 2, 12, 2, 'ink'],
    [6, 4, 20, 2, 'ink'],
    [4, 6, 24, 16, 'ink'],
    [6, 22, 20, 4, 'ink'],
    [10, 26, 12, 2, 'ink'],
    [10, 4, 12, 2, 'yellow'],
    [6, 8, 20, 12, 'yellow'],
    [8, 22, 16, 2, 'yellow'],
    [14, 8, 4, 2, 'ink'],
    [12, 12, 8, 2, 'ink'],
    [14, 16, 4, 2, 'ink'],
    [12, 20, 8, 2, 'ink'],
  ],
}

export default function PixelIcon({ name }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-8 w-8"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {(artwork[name] ?? []).map(([x, y, width, height, color], index) => (
        <rect key={index} x={x} y={y} width={width} height={height} fill={colors[color]} />
      ))}
    </svg>
  )
}
