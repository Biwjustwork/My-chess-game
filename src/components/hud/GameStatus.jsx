import './HUD.css';
import PixelIcon from '../PixelIcon';
import { PIECE_IMAGES, PIECE_NAMES } from '../board/pieceImages';

/**
 * GameStatus - Shows game state, captured pieces, move history, and new game button
 */

function CapturedRow({ color, pieces }) {
  return (
    <div className="captured-row">
      <span className={`player-dot player-dot-${color === 'w' ? 'white' : 'black'}`} />
      <div className="captured-pieces">
        {pieces.map((p, i) => (
          <img key={i} src={PIECE_IMAGES[`${color}${p}`]} alt={PIECE_NAMES[`${color}${p}`]} />
        ))}
        {pieces.length === 0 && <span className="muted">-</span>}
      </div>
    </div>
  );
}

export default function GameStatus({ G, moves }) {
  const { gameStatus, capturedPieces, moveHistory } = G;

  const statusConfig = {
    check: { icon: 'warning', text: 'Check!', className: 'status-check' },
    checkmate: { icon: 'trophy', text: `Checkmate! ${G.currentPlayer === 'w' ? 'Black' : 'White'} wins!`, className: 'status-checkmate' },
    draw: { icon: 'draw', text: 'Draw!', className: 'status-draw' },
    stalemate: { icon: 'draw', text: 'Stalemate!', className: 'status-draw' },
  };

  const status = statusConfig[gameStatus];

  // Format move for display
  const formatMove = (move, idx) => {
    const moveNum = Math.floor(idx / 2) + 1;
    const prefix = idx % 2 === 0 ? `${moveNum}. ` : '';
    if (move.flags === 'teleport') {
      return `${prefix}${move.from}>${move.to} (warp)`;
    }
    const piece = move.piece?.toUpperCase() === 'P' ? '' : move.piece?.toUpperCase() || '';
    const capture = move.captured ? 'x' : '';
    return `${prefix}${piece}${capture}${move.to}`;
  };

  return (
    <div className="rpg-window game-status">
      {/* Status Banner */}
      {status && (
        <div className={`status-banner ${status.className}`}>
          <PixelIcon name={status.icon} /> {status.text}
        </div>
      )}

      {/* Captured Pieces */}
      <div>
        <div className="section-title"><PixelIcon name="skull" /> Captured</div>
        <CapturedRow color="w" pieces={capturedPieces.w} />
        <CapturedRow color="b" pieces={capturedPieces.b} />
      </div>

      {/* Move History */}
      <div>
        <div className="section-title"><PixelIcon name="scroll" /> Moves</div>
        <div className="move-history">
          {moveHistory.length === 0 ? (
            <span className="muted">No moves yet</span>
          ) : (
            <div className="move-list">
              {moveHistory.slice(-20).map((move, idx) => (
                <span key={idx} className="move-entry">
                  {formatMove(move, moveHistory.length - 20 + idx < 0 ? idx : moveHistory.length - 20 + idx)}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* New Game Button */}
      <button className="rpg-btn btn-new-game" onClick={() => moves.resetGame()}>
        <PixelIcon name="reverse_pawns" /> New Game
      </button>
    </div>
  );
}
