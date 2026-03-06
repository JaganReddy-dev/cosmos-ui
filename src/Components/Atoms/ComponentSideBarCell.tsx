const ComponentSideBarCell = ({ componentName }: { componentName: string }) => {
  return (
    <button className="flex cursor-pointer items-center justify-center rounded-3xl border border-black/50 btn-colors p-2 text-xs hover:scale-110 sm:justify-start sm:text-sm dark:border-white/50">
      {/* Icon placeholder — show only on mobile when sidebar is narrow */}
      <span className="text-base sm:hidden">⚙</span>
      <span className="hidden truncate sm:inline">{componentName}</span>
    </button>
  );
};

export default ComponentSideBarCell;
