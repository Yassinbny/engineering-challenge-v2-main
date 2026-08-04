import { Link } from "react-router-dom";

export const ItemRow = ({ index, style, items }) => {
  const item = items[index];

  return (
    <div
      className="flex items-center justify-between border-b border-gray-200 bg-gray-100 px-4 py-2 text-center hover:bg-gray-200 hover:font-bold"
      style={style}
    >
      <Link className="w-full" to={"/items/" + item.id}>
        {item.name}
      </Link>
    </div>
  );
};
