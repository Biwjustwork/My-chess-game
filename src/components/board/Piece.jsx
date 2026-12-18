import { useDrag } from 'react-dnd';

import { PIECE_IMAGES, PIECE_NAMES } from './pieceImages';

/**
 * Chess piece component with drag support — renders piece images
 */
export default function Piece({ piece, square, isCurrentPlayerPiece, isSelected, hidden }) {
  const [{ isDragging }, dragRef] = useDrag(
    () => ({
      type: 'PIECE',
      item: { square, piece },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [piece, square]
  );

  if (!piece) return null;

  const key = `${piece.color}${piece.type}`;
  const imageSrc = PIECE_IMAGES[key];
  const altText = PIECE_NAMES[key] || 'Chess piece';

  if (!imageSrc) return null;

  const activeClass = isSelected 
    ? (piece.color === 'w' ? 'piece-active-w' : 'piece-active-b') 
    : '';

  return (
    <div
      ref={dragRef}
      className={`piece ${isDragging ? 'piece-dragging' : ''} ${activeClass} ${hidden ? 'piece-hidden' : ''}`}
      style={{ opacity: isDragging ? 0.4 : 1 }}
    >
      <img
        src={imageSrc}
        alt={altText}
        className="piece-img"
        draggable={false}
      />
    </div>
  );
}
