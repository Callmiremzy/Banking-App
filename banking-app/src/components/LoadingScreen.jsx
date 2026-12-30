

/**
 * LoadingScreen – a central, responsive loading overlay that appears over the
 * entire viewport while a navigation transition is pending.
 *
 * Props
 * -----
 * isLoading: boolean – `true` when React Router's `useNavigation().state`
 *                  is `"pending"` (i.e. a route change is in progress).
 *
 * The component uses already‑defined CSS classes from `index.css`:
 *   - `.loading-overlay`   – fixed full‑page backdrop
 *   - `.loading-overlay.hidden` – sets opacity/visibility to 0 with a smooth
 *                                 transition
 *   - `.spinner` – a modern rotating spinner
 */
const LoadingScreen = ({ isLoading }) => {
  // When navigation is not pending we still mount the element so that the
  // transition out can be animated; we simply add the "hidden" class.
  const overlayClass = `loading-overlay ${isLoading ? "" : "hidden"}`;

  return (
    <div className={overlayClass}>
      <div className="spinner" aria-label="Loading" />
    </div>
  );
};

export default LoadingScreen;