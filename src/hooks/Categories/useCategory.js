/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import getCategory from "../../services/getCategory.js";
import useMessages from "../ui/useMessages.js";

function useCategory({ slug = null } = {}) {

  const [ category, setCategory ] = useState({});
  const [ loading, setLoading ] = useState(false);

  const { t } = useTranslation();
  const { showMessage } = useMessages()

  useEffect(() => {
      let isMounted = true;
    
      getCategory({ category: slug })
        .then(data => {

          setLoading(true);
          if (isMounted) setCategory(data || {});
        
        }).catch((error) => {
          
          if (!error.response) {
            showMessage({ type: "error", message: t("msgGenreLoadError") });
            return;
          }
  
          switch (error.response.status) {
            case 404:
              showMessage({ type: "warning", message: t("msgGenreNotFound") });
              break;
  
            default:
              showMessage({ type: "error", message: t("msgGenreLoadError") });
          }
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });
  
      return () => isMounted = false;
    }, [slug]);

    return { category, loading }
}

export default useCategory;
