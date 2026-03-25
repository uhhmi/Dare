/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useCallback, useMemo, useRef} from "react";
import DOMPurify from "dompurify";
import { useTranslation } from "react-i18next";

import useMessages from "./ui/useMessages.js";

import getRecords from "../services/getRecords.js";
import axiosInstance from "../services/axios/axios.js";

export const sanitizeConfig = {
  ALLOWED_TAGS: ['b', 'i', 'u', 'em', 'strong', 'br', 'p'],
  ALLOWED_ATTR: [],
  FORBID_TAGS: ['style', 'script', 'iframe', 'frame', 'object', 'embed', 'link'],
  FORBID_ATTR: ['style', 'onerror', 'onload', 'onclick', 'onmouseover'],
  RETURN_DOM: false,
  RETURN_DOM_FRAGMENT: false,
  RETURN_TRUSTED_TYPE: false,
  ADD_ATTR: ['target'],
  ADD_TAGS: [],
};

export function useRecords({ bookId = null } = {}) {
  const { t } = useTranslation();
  const { showMessage } = useMessages();
  
  const [ records, setRecords ] = useState([]);
  const [ loading, setLoading ] = useState(false);

  useEffect(() => {
    let isMounted = true;

    if (isMounted) {
      getRecordsUser();
    }

    return () => {
      isMounted = false;
    };
  }, []);

  const getRecordsUser = useCallback( async () => {
    try {
      setLoading(true);
      const newRecords = await getRecords();
      setRecords(newRecords || []);
    } catch (error) {
      if (!error.response) {
        showMessage({ type: "error", message: t("msgRecordsLoadError") });
        return;
      }

      switch (error.response.status) {
        case 404:
          showMessage({ type: "warning", message: t("msgRecordsNotFound") });
          break;

        default:
          showMessage({ type: "error", message: t("msgRecordsLoadError")});
      }
    } finally {
      setLoading(false)
    }
  }, [])

  const saveRecord = useCallback(({ id, title, subtitle, paragraph, pin, book_id }) => {
    const data = { title, subtitle, paragraph, pin, book_id };
    const action = id ? "patch" : "post";
    const url = id ? `/comments/${id}/` : `/comments/`;

    return axiosInstance[action](url, data);
  }, []);

  const deleteRecord = useCallback(({ id }) => {
    return axiosInstance.delete(`/comments/${id}/`);
  }, []);

  const modalRecords = useMemo(() => {
    return bookId
      ? records.filter(record => record.collected_book_id === bookId)
      : [];
  }, [bookId, records])

  return { 
    records, 
    modalRecords, 
    loading, 
    setRecords, 
    getRecordsUser,
    saveRecord,
    deleteRecord
  };
};

export const useContentEditable = ({ initialValue = "", maxLength = 50 } = {}) => {
  const [ content, setContent ] = useState(initialValue);
  const [ charCount, setCharCount ] = useState(0);
  const editableRef = useRef(null);

  useEffect(() => {
    if (!content) return;
    editableRef.current.innerHTML = initialValue
    setCharCount(initialValue.length);
  }, [])

  const placeCaretAtEnd = (el) => {
    const range = document.createRange();
    const selection = window.getSelection();
    range.selectNodeContents(el);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  const handleInput = (e) => {
    const cleanHTML = DOMPurify.sanitize(e.currentTarget.innerHTML, {
      ...sanitizeConfig,
      ALLOWED_TAGS: [],
    });

    if (cleanHTML.length <= maxLength) {
      setContent(cleanHTML);
      setCharCount(cleanHTML.length);
    } else {
      e.currentTarget.innerHTML = content;
      placeCaretAtEnd(e.currentTarget);
    }
  };

  const handlePaste = (e, currentCharCount) => {
    e.preventDefault();
    const clipboardData = e.clipboardData || window.clipboardData;
    const pastedText = clipboardData.getData('text/plain');
    const remainingChars = maxLength - currentCharCount;
    
    if (remainingChars > 0) {
      const selection = window.getSelection();
      if (!selection.rangeCount) return;
      
      const range = selection.getRangeAt(0);
      range.deleteContents();
      range.insertNode(document.createTextNode(pastedText.substring(0, remainingChars)));
      
      const newHTML = editableRef.current.innerHTML;
      const cleanHTML = DOMPurify.sanitize(newHTML, {
        ...sanitizeConfig,
        ALLOWED_TAGS: [],
      });
      
      setContent(cleanHTML);
      setCharCount(cleanHTML.length);
    }
  };

  return {
    content,
    charCount,
    editableRef,
    handleInput,
    handlePaste,
    maxLength,
  };
};
