// Shows the mode a click switches to: a moon in light mode, a sun in dark mode.
const ThemeBadge = ({ dark }: { dark: boolean }) => {
  return (
    <span className="absolute -right-[3px] bottom-0 grid size-[17px] place-items-center rounded-full border-[1.5px] border-body bg-card text-body">
      <svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true">
        {dark ? (
          <g fill="currentColor" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="4.5" />
            <path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6 6 6M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4" />
          </g>
        ) : (
          <path fill="currentColor" d="M21 14.5A9.5 9.5 0 1 1 9.5 3a7.5 7.5 0 0 0 11.5 11.5Z" />
        )}
      </svg>
    </span>
  );
};
export default ThemeBadge;
