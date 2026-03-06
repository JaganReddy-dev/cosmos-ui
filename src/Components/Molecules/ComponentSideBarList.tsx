import ComponentSideBarCell from "../Atoms/ComponentSideBarCell";

const ComponentSideBarList = ({ list }: { list: string[] }) => {
  return (
    <div className="flex flex-col gap-2 p-2 sm:p-3">
      {list.map((componentName, i) => (
        <ComponentSideBarCell
          key={`${componentName}-${i}`}
          componentName={componentName}
        />
      ))}
    </div>
  );
};

export default ComponentSideBarList;
