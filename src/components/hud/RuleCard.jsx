import PixelIcon from '../PixelIcon';
import './HUD.css';

const TYPE_CLASSES = {
  MOVEMENT: 'badge-movement',
  CAPTURE: 'badge-capture',
  SPECIAL: 'badge-special',
  BOARD: 'badge-board',
};

export default function RuleCard({ activeRules }) {
  return (
    <div className="rpg-window">
      <div className="section-title">
        <PixelIcon name="dice" /> Active Rules
      </div>

      {(!activeRules || activeRules.length === 0) ? (
        <div className="no-rules-placeholder">
          <PixelIcon name="hourglass" size={32} />
          <p>No rules active yet.</p>
          <p>A new rule appears every 5 turns!</p>
        </div>
      ) : (
        <div className="rule-list">
          {activeRules.map((rule, idx) => (
            <div key={rule.id + '-' + idx} className="rule-item" tabIndex={0}>
              <PixelIcon name={rule.id} size={32} />
              <div className="rule-body">
                <div className="rule-name">{rule.name}</div>

                <div className="rule-badges">
                  <span className={`rule-type-badge ${TYPE_CLASSES[rule.type] || 'badge-special'}`}>
                    {rule.type}
                  </span>
                  {rule.duration > 0 && (
                    <span className="rule-type-badge badge-duration">
                      {rule.duration} {rule.duration === 1 ? 'TURN' : 'TURNS'}
                    </span>
                  )}
                </div>

                <div className="rule-desc-wrap">
                  <div>
                    <p className="rule-desc">{rule.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
