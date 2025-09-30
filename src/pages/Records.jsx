import { Link } from "react-router-dom";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";

import { AddIcon, ArrowIcon, RecordIcon } from "../components/utils/icons/UIcons.jsx";
import { SimpleSearch } from "../components/utils/Search.jsx";
import MessageContainer from "../components/utils/Message.jsx";
import Loading from "../components/utils/Loading.jsx";

import { PaginatedModalRecords } from "../components/pagination/PaginatedRecords.jsx";
import { ModalRecording } from "../components/Records.jsx";
import { RecordItem } from "../components/utils/Items&Rows.jsx";

import { useRecords } from "../hooks/useRecords.js";
import useCollection from "../hooks/useCollection.js";
import useMessages from "../hooks/ui/useMessages.js";

function Records () {

  const { t } = useTranslation();

  const [ isDesktop, setIsDesktop ] = useState(window.innerWidth >= 768);
  const [ isDragging, setIsDragging ] = useState(false);
  const [ mouseDownInside, setMouseDownInside ] = useState(false);
  
  const modalRef = useRef(null);

  const { messages, showMessage } = useMessages();

  const [ selectedBook, setSelectedBook ] = useState(null);
  const { modalRecords, loading, getRecordsUser, saveRecord, deleteRecord } = useRecords({ bookId: selectedBook });

  const [ selectedRecord, setSelectedRecord ] = useState(null);

  const [ collectionSearch, setCollectionSearch ] = useState("");
  const { collection } = useCollection({ collectionSearch, bookId: selectedBook });

  const [ isModalOpen, setModalOpen ] = useState(false);
  const [ recording, setRecording ] = useState(false);

  const [ hideCollection, setHideCollection ] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    // Cleanup: Re-enable scrolling when component unmounts
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isModalOpen]);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
      // Optional: Auto-show categories when resizing to desktop
      if (window.innerWidth >= 768 && hideCollection) {
        setHideCollection(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [hideCollection]);

  // const toggleEdit = (id) => {
  //   setEditingIds(prevState =>
  //     prevState.includes(id)
  //       ? prevState.filter(item => item !== id)
  //       : [...prevState, id]
  //   );
  // };

  const initialRecord = useMemo(() => 
    modalRecords.find(r => r.id === selectedRecord) ?? null
  ,[selectedRecord, modalRecords]);

  const onClose = () => {
    setModalOpen(false);
    setRecording(false);
    setSelectedRecord(null);
  };

  const handleMouseDown = () => {
    setMouseDownInside(true);
  };

  const handleMouseMove = () => {
    if (mouseDownInside) {
      setIsDragging(true);
    }
  };

  const handleMouseUp = (e) => {
    if (
      modalRef.current &&
      !modalRef.current.contains(e.target) &&
      !isDragging &&
      mouseDownInside
    ) {
      onClose();
    }
    setIsDragging(false);
    setMouseDownInside(false);
  };

  const cancelRecording = useCallback(() => {
    setRecording(false);
    setSelectedRecord(null);
  }, []);

  const handleSave = ({ id, title, subtitle, paragraph, pin }) => {
    console.log(paragraph)
    saveRecord({ id, title, subtitle, paragraph, pin, book_id: selectedBook })
      .then(res => {
        console.log("Save response:", res);
        if (res.status === 200 || res.status === 201) {
          getRecordsUser();
          setRecording(false);
          showMessage({ type: "success", message: t("msgRecordSuccess")})
        }
      })
      .catch(err => {
        if (err.response.data.title[0] === "This field may not be blank.")
          showMessage({ type: "error", message: t("msgRecordTitleFailure")})
        
        else showMessage({ type: "error", message: t("msgRecordfailure")});
        console.error("Save failed:", err);
      });
  };

  const handleDelete = ( id ) => {
    if (!id) return;
    deleteRecord({ id })
      .then(res => {
        if (res.status === 204) {
          getRecordsUser();
          setSelectedRecord(null);
          setRecording(false);
          showMessage({ type: "success", message: t("msgRecordDeleteSuccess")})
        }
      }).catch(err => {
        showMessage({ type: "error", message: t("msgRecordDeleteFailure")});
        console.error("Delete failed:", err);
      });
  };
        

  const handleRecordSelect = useCallback((id) => {
    setSelectedRecord(id);
    setRecording(true);
  }, []);

  return <>
    { messages && <MessageContainer messages={messages}/>}
    {/* Modal window */}
    <div
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      className={`fixed z-30 inset-0 grid place-content-center bg-black/25 backdrop-blur-xs ${
        isModalOpen ? "block" : "hidden"
      }`}
    >
      <section
        ref={modalRef}
        onMouseLeave={() => setIsDragging(false)}
        className="overflow-auto m-5 min-w-2xs max-w-5xl min-h-[560px] max-h-[850px] bg-bland rounded-md dark:text-gray-300"
      >
        <div className="mx-auto max-w-sm">
          <SimpleSearch onChange={(e) => setCollectionSearch(e.target.value)}/>  
        </div>

        <div className={`w-full h-[89%] ${selectedBook ? "flex flex-col md:flex-row" : null}`}>
          <div className={`relative md:overflow-auto`}>
              <h2 className={`m-2 p-2 font-Tangerine text-bland-shadow text-4xl ${ selectedBook ? "text-left md:text-center" : "text-center"}`}>
              {t("collection")}
              { isDesktop ? null 
                : selectedBook ? (
                  <span 
                    className={`float-right scale-75 ${!hideCollection ? "" : "rotate-180"} transition-transform cursor-pointer`} 
                    onClick={() => setHideCollection(prev => !prev)}
                  >
                    <ArrowIcon />
                  </span>
                ) : null
              }
            </h2>

            <ul className={`flex gap-4 p-4 m-2
              ${!selectedBook ? "max-h-fit flex-wrap justify-evenly" : ""}
              ${selectedBook && isDesktop ? "md:flex-col md:overflow-auto" : ""}
              ${selectedBook && !isDesktop ? "flex-nowrap overflow-x-auto" : ""}
              ${ !isDesktop 
                  ? selectedBook 
                    ? hideCollection 
                      ? "max-h-0" 
                      : "max-h-72" 
                    : "max-h-fit" 
                  : ""
              }
              transition-[max-height] duration-500 ease-in-out`}
            >
              {collection && collection?.length > 0 ? (
                collection?.map(item => (
                  <RecordItem
                    key={item.id} 
                    item={item}
                    recording={recording}
                    selected={selectedBook === item.id}
                    onSelect={() => setSelectedBook(prev => prev !== item.id ? item.id : null)}
                  />
                ))
              ) : (
                <Link to="/collect" className="p-5 rounded-md hover:bg-bland-shadow/10">
                  <AddIcon style={{ "margin": "auto"}}/> 
                  <p>{t("collectBooks")}</p>
                </Link>
              )}
            </ul>

            { isDesktop ? null
              : selectedBook ? (
                <div className={`absolute inset-0 h-full bg-gradient-to-t 
                  from-bland from-40% via-bland/80 via-50% to-transparent to-70%
                  pointer-events-none ${hideCollection ? "opacity-100" : "opacity-0"} 
                  transition-opacity duration-700`} 
                />
              ) : null
            }
          </div>
             

          {/* Selected Item Section (remains unchanged)  flex flex-col md:flex-row flex-wrap justify-center items-center md:justify-evenly gap-2 */}
          { selectedBook && <div
              className={`overflow-auto flex-1 flex flex-col justify-between min-w-4/5 md:min-w-lg lg:min-w-xl m-2 p-2
                ${!recording && "border border-dashed border-morpho-100"}`}
            >
              {
                recording && (
                  <ModalRecording 
                    initialRecord={initialRecord} 
                    cancelRecording={cancelRecording} 
                    saveRecord={handleSave}
                    deleteRecord={handleDelete}
                  />
                    
                )
              }
              {
                !recording && loading && (
                  <Loading />
                )
              }
              {
                !recording && !loading && modalRecords?.length > 0
                  ? <PaginatedModalRecords records={modalRecords} toggleRecording={() => setRecording(true)} handleRecordSelect={handleRecordSelect}/>
                  : !recording && <div
                      className={`m-auto md:size-fit ${ modalRecords?.length > 0 ? "size-fit" : "size-full"}`}
                      onClick={() => setRecording(true)}
                    >
                      <div className="grid place-content-center p-10 size-full bg-bland-shadow/15 
                        hover:bg-bland-shadow/20 text-center rounded hover:cursor-pointer"
                      >
                        <RecordIcon style={{ "margin": "auto"}}/>
                        <strong className="font-Manjari">
                          {t("addRecord")}
                        </strong>
                      </div>
                    </div>
              }
              
            </div>
          }
        </div>
      </section>
    </div>
    
    <div
      onClick={() => setModalOpen(prevState => !prevState)}
      className="absolute top-2/4 left-2/4 -translate-y-1/2 -translate-x-2/4 p-5
      bg-bland text-center dark:text-gray-300 font-Manjari
        border-4 border-bland
        hover:cursor-pointer rounded shadow-md transition-colors duration-200"
    >
      <AddIcon style={{ "margin": "auto" }} />
      <p>{t("seeRecords")}</p>
    </div>      
  </>
}

export default Records;
