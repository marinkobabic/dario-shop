type LoadingStateProps = {
  background?: string;
  color?: string;
  label?: string;
  minHeight?: string;
};

export function LoadingState({
  background = "transparent",
  color = "currentColor",
  label = "Loading...",
  minHeight = "100vh",
}: LoadingStateProps) {
  return (
    <div
      className="ds-loading"
      style={{
        background,
        color,
        minHeight,
      }}
    >
      {label}
    </div>
  );
}
