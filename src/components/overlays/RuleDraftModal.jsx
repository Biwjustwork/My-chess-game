import PixelIcon from '../PixelIcon';
import './Overlays.css';

export default function RuleDraftModal({ draftedRules, onSelectRule }) {
  if (!draftedRules || draftedRules.length === 0) return null;

  return (
    <div className="popup-overlay">
      <div className="rpg-window draft-window" role="dialog" aria-modal="true" aria-labelledby="draft-title">
        <h2 id="draft-title" className="draft-title">DRAFT A RULE</h2>
        <p>Choose one rule to apply to the game!</p>

        <div className="draft-cards">
          {draftedRules.map((rule, idx) => (
            <button
              type="button"
              key={rule.id}
              autoFocus={idx === 0}
              onClick={() => onSelectRule(rule.id)}
              className="draft-card"
            >
              <PixelIcon name={rule.id} size={64} />
              <span className="draft-card-name">{rule.name}</span>
              <span className="draft-card-desc">{rule.description}</span>
              <span className="draft-card-duration">
                <PixelIcon name="hourglass" />
                Lasts for {rule.duration} {rule.duration === 1 ? 'turn' : 'turns'}
              </span>
              <span className="draft-card-select">SELECT</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
