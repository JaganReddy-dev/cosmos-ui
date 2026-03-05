const BrandHeader = ({ Brand }: { Brand: string }) => {
  return (
    <h1 className="flex h-full cursor-pointer items-center justify-between text-3xl font-semibold text-black dark:text-white">
      <span className="relative mr-2 inline-block overflow-hidden rounded-full">
        <img src="/planet.png" alt="cosmos ui" className="block h-8 w-8" />
        <span className="absolute inset-0 animate-shine rounded-full shine-overlay dark:shine-overlay-dark" />
      </span>
      <p className="mb-1 flex items-center">{Brand}</p>
    </h1>
  );
};

export default BrandHeader;
