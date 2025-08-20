import { useState } from "react";
import menu from "@/constant/listMenu";
import Link from "next/link";
import IconChevronDown from "../icon/IconChevronDown";
import IconChevronUp from "../icon/IconChevronUp";

export function RenderSideBarNoChild(data) {
  const Icon = data.data.icon;

  return (
    <>
      <li>
        <Link
          href={data.data.path}
          className="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
        >
          <Icon className="w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
          <span className="ml-3">{data.data.name}</span>
        </Link>
      </li>
    </>
  );
}

export function RenderSideBarWithChild(data) {
  const [childActive, setChildActive] = useState(false);
  const handleParent = () => {
    setChildActive(!childActive);
  };

  const Icon = data.data.icon;

  return (
    <li>
      <button
        type="button"
        className="flex items-center w-full p-2 text-base text-gray-900 transition duration-75 rounded-lg group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
        aria-controls="dropdown-example"
        data-collapse-toggle="dropdown-example"
        onClick={() => handleParent()}
      >
        <Icon
          className={
            "w-5 h-5 text-gray-500 transition duration-75 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"
          }
        />
        <span className="flex-1 ml-3 text-left whitespace-nowrap">
          {data.data.name}
        </span>
        {childActive ? (
          <IconChevronUp className={"w-3 h-3"} />
        ) : (
          <IconChevronDown className={"w-3 h-3"} />
        )}
      </button>
      {data.data.child.map((item, idx) => (
        <ul
          id="dropdown-example"
          className={`py-2 space-y-2 ${childActive ? "block" : "hidden"}`}
          key={idx}
        >
          <li>
            <a
              href={item.path}
              className="flex items-center w-full p-2 text-gray-900 transition duration-75 rounded-lg pl-11 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700"
            >
              {item.name}
            </a>
          </li>
        </ul>
      ))}
    </li>
  );
}

export default function Sidebar() {
  return (
    <>
      <aside
        id="sidebar-multi-level-sidebar"
        className="fixed top-0 left-0 z-40 w-64 h-screen pt-20 transition-transform -translate-x-full bg-slate-50 border-r border-gray-200 sm:translate-x-0 dark:bg-gray-800 dark:border-gray-700"
        aria-label="Sidebar"
      >
        <div className="h-full px-3 pb-4 overflow-y-auto bg-slate-50 dark:bg-gray-800">
          <ul className="space-y-2 font-medium">
            {menu.map((item, idx) =>
              item.child.length === 0 ? (
                <RenderSideBarNoChild data={item} key={idx} />
              ) : (
                <RenderSideBarWithChild data={item} key={idx} />
              )
            )}
          </ul>
        </div>
      </aside>
    </>
  );
}
