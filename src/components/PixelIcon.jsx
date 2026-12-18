/**
 * PixelIcon - 16x16 pixel-art icon from assets/icons.
 * Rule icons are named after the rule id. Keep `size` a multiple of 16 for crisp pixels.
 */
const ICONS = import.meta.glob('../assets/icons/*.png', { eager: true, import: 'default' });

export default function PixelIcon({ name, size = 16, className = '' }) {
  const src = ICONS[`../assets/icons/${name}.png`] ?? ICONS['../assets/icons/unknown.png'];
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`pixel-icon ${className}`}
      draggable={false}
    />
  );
}
