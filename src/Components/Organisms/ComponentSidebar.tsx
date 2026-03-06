import ComponentSideBarList from "../Molecules/ComponentSideBarList";
const ComponentSidebar = () => {
  return (
    <div className="h-screen w-12 shrink-0 border-r border-black/10 sm:w-32 md:w-48 dark:border-white/10">
      <ComponentSideBarList list={["Button", "Card", "Badge", "Input"]} />
    </div>
  );
};

export default ComponentSidebar;
