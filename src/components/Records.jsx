import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Pin, DropdownPinSelector } from "./utils/Pin&Button.jsx";
import { useContentEditable } from "../hooks/useRecords.js";

import PropTypes from "prop-types";

const PIN_TYPE_BACKGROUND = {
  home: "gradient--sunset",
  cactus: "gradient--sunset",
  fish: "gradient--shore",
  strawberry: "gradient--shore",
  cheese: "gradient--abyss",
  orange: "gradient--abyss",
  default: "gradient--abyss",
  purple: "gradient--lolipop",
  golden: "gradient--deep",
  female: "gradient--clear",
  male: "gradient--blush",
};

export const ModalRecord = ({ record, handle }) => {
  
  return <li onClick={() => handle(record.id)} className="group relative overflow-hidden flex flex-col w-56 h-48 font-Montserrat hover:cursor-pointer">
    <span 
      className={`absolute bottom-18 right-5 z-20 p-1 w-15 h-12 rounded-t-xl
        translate-x-3 translate-y-2 group-hover:translate-y-0 ${PIN_TYPE_BACKGROUND[record.pin]}
        transition-transform duration-500 ease-in-out`}
    >
      <Pin type={record.pin}/>
    </span>
    <p 
      className="absolute z-10 inset-0 p-2 size-full bg-white dark:text-black line-clamp-3 
        rounded-xl scale-95 translate-y-11 group-hover:translate-y-8 transition-transform duration-500 ease-in-out"
    >
      {record.paragraph}
    </p>
    <div className="absolute z-30 bottom-0 p-2 w-full h-2/5 rounded-md gradient--folder" 
      >
      <h4 className="font-Funnel text-xl text-black truncate">{record.title}</h4>
      <h5 className="p-2 text-gray-700 font-semibold text-sm truncate">{record.subtitle}</h5>
    </div>
  </li>
};

export const ModalRecording = ({ initialRecord, cancelRecording, saveRecord, deleteRecord } = {}) => {
  const { t } = useTranslation();
  const isNew = !initialRecord;
  const [ pin, setPin ] = useState(initialRecord?.pin || "default");
  const [ isEditable, setIsEditable ] = useState(isNew ? true : false);
  const [ confirmStage, setConfirmStage ] = useState(null);

  const {
    content: title,
    charCount: titleCharCount,
    editableRef: titleEditableRef,
    handleInput: handleTitleInput,
    handlePaste: handleTitlePaste
  } = useContentEditable({ initialValue: initialRecord?.title, maxLength: 55});

  // Subtitle configuration
  const {
    content: subtitle,
    charCount: subtitleCharCount,
    editableRef: subtitleEditableRef,
    handleInput: handleSubtitleInput,
    handlePaste: handleSubtitlePaste
  } = useContentEditable({ initialValue: initialRecord?.subtitle, maxLength: 75});

  const {
    content: paragraph,
    charCount: paragraphCharCount,
    editableRef: paragraphEditableRef,
    handleInput: handleParagraphInput,
    handlePaste: handleParagraphPaste
  } = useContentEditable({ initialValue: initialRecord?.paragraph, maxLength: 4500});

  const handleKeyDown = (e) => {
    // Handle Enter key
    if (e.key === 'Enter') {
      e.preventDefault();
      document.execCommand('insertLineBreak');
      
      setTimeout(() => {
        const range = document.createRange();
        const selection = window.getSelection();
        range.setStartAfter(paragraphEditableRef.current.lastChild);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
      }, 0);
    }
    
    // Handle Tab key
    if (e.key === 'Tab') {
      e.preventDefault();
      const selection = window.getSelection();
      if (selection.rangeCount === 0) return;
      
      const range = selection.getRangeAt(0);
      const tabNode = document.createTextNode('\t');
      
      range.deleteContents();
      range.insertNode(tabNode);
      
      // Move cursor after the tab
      range.setStartAfter(tabNode);
      range.collapse(true);
      
      selection.removeAllRanges();
      selection.addRange(range);
      
      // Trigger input to update state
      const event = new Event('input', { bubbles: true });
      paragraphEditableRef.current.dispatchEvent(event);
    }
  };

  const handleStageCancel = () => {
    console.log("initial", initialRecord, paragraph, title ,subtitle)
    if (initialRecord?.id) {
      const isUnchanged = initialRecord.paragraph === paragraph && 
                        initialRecord.title === title && 
                        initialRecord.subtitle === subtitle;
      
      if (isUnchanged) {
        cancelRecording();
        return;
      }
      setConfirmStage("cancel");
      return;
    }
    
    if (paragraph > 0 || title > 0 || subtitle > 0) {
      setConfirmStage("cancel");
    } else {
      cancelRecording();
    }
  };

  return <div className="w-full">
    <form 
      method="POST"
      onSubmit={(e) => {
        e.preventDefault();
        saveRecord({ 
          id: initialRecord?.id,
          title,
          subtitle,
          paragraph,
          pin,
        });
      }}
      className="relative"
    >
      <DropdownPinSelector pin={pin} onSelect={setPin} backgroundGradient={PIN_TYPE_BACKGROUND[pin]}/>
      <div className="flex flex-col gap-1 my-1 md:m-2">
        <h4
          ref={titleEditableRef}
          contentEditable={isEditable && !confirmStage}
          onInput={handleTitleInput}
          onPaste={(e) => handleTitlePaste(e, titleCharCount)}
          suppressContentEditableWarning
          className="outline-none p-1 md:w-lg lg:w-xl
            font-Funnel font-light text-center text-lg text-bland-shadow rounded shadow-md
            bg-gradient-to-t from-blando-400 via-blando-300 to-blando-100"
        />
        <h5
          ref={subtitleEditableRef}
          contentEditable={isEditable && !confirmStage}
          onInput={handleSubtitleInput}
          onPaste={(e) => handleSubtitlePaste(e, subtitleCharCount)}
          suppressContentEditableWarning
          className="outline-none p-1 md:w-lg lg:w-xl
            font-Manjari font-semibold text-center text-bland-shadow/60 indent-2 rounded shadow-md
            bg-gradient-to-t from-blando-200 to-blando-400 "/>
      </div>
      <div className="md:m-2 md:w-lg lg:w-xl rounded antique-paper">
        <p 
          ref={paragraphEditableRef} 
          contentEditable={isEditable && !confirmStage}
          onInput={handleParagraphInput}
          onPaste={(e) => handleParagraphPaste(e, paragraphCharCount)}
          onKeyDown={handleKeyDown}
          dir="ltr"
          suppressContentEditableWarning
          className="overflow-y-auto p-1 md:w-lg lg:w-xl h-96 md:h-[455px] tracking-wide
            outline-none shadow-md notebook-lines"
        />
      </div>

      <div className="p-2 font-Manjari font-semibold text-sm text-end text-bland-shadow/60">
        {t("characters")}: {paragraphCharCount}/4500
      </div>

      { confirmStage === "cancel" &&
        <p className="absolute bottom-15 right-0 m-2 p-2 w-sm bg-bland font-Manjari rounded base_border">
          {t("changes")}
          <br/>
          <strong 
            onClick={() => {
              setConfirmStage(null)
            }} 
            className="float-start m-2 p-2 shadow-inner shadow-indigo-500 rounded hover:text-indigo-500
              hover:cursor-pointer transition-colors">{t("back")}</strong>

          <strong 
            onClick={() => {
              setConfirmStage(null);
              cancelRecording();
            }} 
            className="float-end m-2 p-2 shadow shadow-rose-800 rounded hover:text-rose-800 
              hover:cursor-pointer transition-colors">{t("continue")}</strong>
        </p>
      }

      { confirmStage === "delete" &&
        <p className="absolute bottom-15 m-2 p-2 w-sm bg-bland font-Manjari rounded base_border">
          {t("deletion")}
          <br/>
          <strong 
            onClick={() => {
              setConfirmStage(null);
            }} 
            className="float-start m-2 p-2 shadow-inner shadow-indigo-500 rounded hover:text-indigo-500
              hover:cursor-pointer transition-colors">{t("back")}</strong>
          <strong
            onClick={() => deleteRecord(initialRecord?.id)}
            className="float-end m-2 p-2 shadow shadow-rose-800 rounded hover:text-rose-800 
              hover:cursor-pointer transition-colors">{t("continue")}</strong>
        </p>
      }
        
      <div className={`flex m-2 font-Manjari font-semibold ${ initialRecord && initialRecord.id ? "justify-between" : "justify-end" }`}>

        { initialRecord && initialRecord.id &&
          <button 
            type="button"
            disabled={!!confirmStage}
            onClick={(e) => {
              e.preventDefault();
              setConfirmStage("delete");
            }}
            className={`justify-self-start m-2 px-4 py-2 size-fit rounded shadow-inner shadow-rose-700
            ${ confirmStage ? "" : "hover:text-rose-700 hover:cursor-pointer"} transition-colors`}
          >
            {t("delete")}
          </button>
        }

        <div className="flex flex-col-reverse sm:flex-row">
          <button 
            type="button"
            disabled={!!confirmStage}
            onClick={handleStageCancel}
            className={`justify-self-start m-2 px-4 py-2 rounded shadow-inner shadow-rose-400
            ${ confirmStage ? "" : "hover:text-rose-400 hover:cursor-pointer"} transition-colors`}
          >
            {t("cancel")}
          </button>

          { initialRecord && initialRecord.id && !isEditable &&
            <button 
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setIsEditable(true);
                paragraphEditableRef.current.focus();
              }}
              disabled={!!confirmStage}
              className={`justify-self-start m-2 px-4 py-2 rounded shadow-inner shadow-indigo-500
            ${ confirmStage ? "" : "hover:text-indigo-500 hover:cursor-pointer"} transition-colors`}
            >
              {t("edit")}
            </button>
          }

          { isEditable &&
            <button 
              type="submit" 
              disabled={!!confirmStage}
              className={`justify-self-start m-2 px-4 py-2 rounded shadow-inner shadow-emerald-400
            ${ confirmStage ? "" : "hover:text-emerald-400 hover:cursor-pointer"} transition-colors`}
            >
              {t("save")}
            </button>
          }
        </div>

      </div>
    </form>
  </div>
};

ModalRecord.propTypes = {
  record: PropTypes.object.isRequired,
  handle: PropTypes.func
};

ModalRecording.propTypes = {
  initialRecord: PropTypes.object,
  cancelRecording: PropTypes.func,
  saveRecord: PropTypes.func,
  deleteRecord: PropTypes.func
};
