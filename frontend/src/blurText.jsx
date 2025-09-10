import './blurText.css';

function BlurText({ text = "Hover me!", blurAmount = 3, transitionDuration = 0.3, isBlurred = true }) {
  return (
    <span
      className={`blur-text ${isBlurred ? 'blurred' : ''}`}
      style={{
        filter: isBlurred ? `blur(${blurAmount}px)` : 'none',
        transition: `filter ${transitionDuration}s ease`
      }}
    >
      {text}
    </span>
  );
}

export default BlurText;