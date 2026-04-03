import { Link } from "react-router-dom";

import PropTypes from "prop-types";

// export const Author = ({ author }) => {
//   return <li className="max-w-60 h-fit m-2 rounded-md shadow shadow-neutral-500">
//     <Link to={`/author/${author.slug}`} className="flex p-2 gap-5 rounded-md hover:bg-bland-shadow/15">
//       <img src={author.picture} alt={`author picture ${author.author}`} className="h-12 w-10"/>
//       <h3 className="size-full mx-2 font-Funnel">{author.author}</h3>
//     </Link>
//   </li>
// };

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

export const CategoryDataRow = ({ headData, main_category, data }) => {

  return <tr>
    <th className="w-1/12 p-4 font-Tangerine text-2xl lg:text-3xl border-r border-b border-neutral-300">
      {headData}
    </th>
    <td className="px-5 font-Manjari font-semibold whitespace-nowrap border-b border-neutral-300 overflow-x-auto">
      <div className="flex flex-wrap gap-2 py-2">
        { 
          !main_category 
            ? "" 
            : <Link 
                to={`/category/${main_category.slug}`} 
                className="text-blue-400 hover:text-blue-600"
              >
                {main_category.name}
              </Link>
        }

        {
          data.map((c) => (
            <Link
              key={c.id}
              to={`/category/${c.slug}`}
              className="text-blue-400 hover:text-blue-600"
            >
              {c.name}
            </Link> 
          ))
        }
      </div>
    </td>
  </tr>
};

// Author.propTypes = {
//   author: PropTypes.object,
// };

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