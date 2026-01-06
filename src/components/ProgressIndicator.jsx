export default function ProgressIndicator({ progress }) {
  return (
    <div className="progress">
      <div
        className="bar"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
