interface OrnateChoiceButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

const OrnateChoiceButton = ({
  label,
  onClick,
  disabled = false,
}: OrnateChoiceButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="cinematic-choice cta-label"
  >
    <span className="cinematic-choice__finial" aria-hidden="true">
      ◇
    </span>
    <span className="cinematic-choice__label">{label}</span>
    <span className="cinematic-choice__finial" aria-hidden="true">
      ◇
    </span>
  </button>
);

export default OrnateChoiceButton;
