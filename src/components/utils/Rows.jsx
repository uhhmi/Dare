import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import PropTypes from "prop-types";

export const DataRow = ({ headData, data, slug, type }) => {
  const path = slug ? `/${type}/${slug}` : null;
  
  return <tr>
    <th className="w-1/12 p-4 font-Tangerine text-2xl lg:text-3xl border-r border-b border-neutral-300">{headData}</th>
    <td className="px-4 font-Manjari font-semibold text-sm md:text-md border-b border-neutral-300">
      { path
          ? <Link to={path} className="text-blue-400 hover:text-blue-600">{data}</Link>
          : data
      }
    </td>
  </tr>
};

export const CategoryDataRow = ({ headData, main_category, data = [] }) => {
  const { i18n } = useTranslation();

  const isSpanish = i18n.language.startsWith("es");

  const getName = (obj) => {
    if (!obj) return "";
    return isSpanish ? obj.name_es : obj.name;
  };

  return <tr>
    <th className="w-1/12 p-4 font-Tangerine text-2xl lg:text-3xl border-r border-b border-neutral-300">
      {headData}
    </th>
    <td className="px-5 font-Manjari font-semibold whitespace-nowrap border-b border-neutral-300 overflow-x-auto">
      <div className="flex flex-wrap gap-2 py-2">
        {main_category && (
          <Link
            to={`/category/${main_category.slug}`}
            className="text-blue-400 hover:text-blue-600"
          >
            {getName(main_category)}
          </Link>
        )}

        {
          data.length > 0 &&
            data.map((c) => (
              <Link
                key={c.id}
                to={`/category/${c.slug}`}
                className="text-blue-400 hover:text-blue-600"
              >
                {getName(c)}
              </Link>
        ))}
      </div>
    </td>
  </tr>
};

DataRow.propTypes = {
  headData: PropTypes.string,
  data: PropTypes.string,
  slug: PropTypes.string,
  type: PropTypes.string
};

CategoryDataRow.propTypes = {
  headData: PropTypes.string,
  main_category: PropTypes.object,
  data: PropTypes.array,
};