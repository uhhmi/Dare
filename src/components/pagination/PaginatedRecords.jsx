import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { ArrowIcon, RecordIcon } from "../utils/icons/UIcons.jsx";
import { ModalRecord } from "../Records.jsx";

import useDevice from "../../hooks/ui/useDevice.js";

import PropTypes from "prop-types";

export const PaginatedModalRecords = ({ records, onRecord, onUpdate }) => {
  const { t } = useTranslation();
  const { recordsPerPage } = useDevice();
  const totalPages = Math.ceil(records.length / recordsPerPage);
  
  const [ currentPage, setCurrentPage ] = useState(1);

  const startIndex = (currentPage - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;
  const currentRecords = records.slice(startIndex, endIndex);

  useEffect(() => {
    setCurrentPage(1);
  }, [recordsPerPage]);

  return <>
    {/* Records Container */}
    {records && records?.length && (
      <ul className="grid grid-auto-rows-auto md:grid-rows-3 xs:grid-cols-2 lg:grid-cols-3 place-items-center gap-2 p-2">
        {currentRecords.map((record) => (
          <ModalRecord
            key={record.id}
            record={record}
            onUpdate={onUpdate}
          />
        ))}
        <li 
          className={`md:size-fit self-end ${ records?.length > 0 ? "size-fit" : "size-full"}`}
          onClick={onRecord}
        >
          <div className="flex flex-col justify-center items-center py-10 px-20 size-full
            bg-bland-shadow/15 hover:bg-bland-shadow/20 text-center rounded hover:cursor-pointer"
          >
            <RecordIcon />
            <strong className="font-Manjari">
              {t("addRecord")}
            </strong>
          </div>
        </li>
      </ul>
    )}

    {/* Pagination - Same as original */}
    {records && records.length > 0 && (
      <div className="flex justify-center items-center gap-2 p-4 font-Manjari font-semibold text-bland-shadow">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="py-2 px-3 rounded hover:bg-bland-shadow/10 disabled:opacity-50"
        >
          <ArrowIcon direction="left"/>
        </button>

        {/* First page */}
        <button
          onClick={() => setCurrentPage(1)}
          className={`py-2 px-4 rounded hover:bg-bland-shadow/10 ${
            currentPage === 1 ? "bg-bland-shadow/10" : ""
          }`}
        >
          1
        </button>

        {/* Ellipsis */}
        {currentPage > 3 && <span className="px-2">...</span>}

        {/* Middle pages */}
        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter(page => 
            page > 1 && 
            page < totalPages && 
            Math.abs(page - currentPage) <= 2
          )
          .map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`py-2 px-4 rounded hover:bg-bland-shadow/10 ${
                currentPage === page ? "bg-bland-shadow/10" : ""
              }`}
            >
              {page}
            </button>
          ))}

        {currentPage < totalPages - 2 && <span className="px-2">...</span>}

        {/* Last page */}
        {totalPages > 1 && (
          <button
            onClick={() => setCurrentPage(totalPages)}
            className={`py-2 px-4 rounded hover:bg-bland-shadow/10 ${
              currentPage === totalPages ? "bg-bland-shadow/10" : ""
            }`}
          >
            {totalPages}
          </button>
        )}

        <button
          onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="py-2 px-3 rounded hover:bg-bland-shadow/10 disabled:opacity-50"
        >
          <ArrowIcon direction="right"/>
        </button>
      </div>
    )}
  </>
};

PaginatedModalRecords.propTypes = {
  records: PropTypes.array.isRequired,
  onRecord: PropTypes.func.isRequired,
  onUpdate: PropTypes.func.isRequired
};
