import { useState, useEffect, useRef } from "react";

import axiosInstance from "../services/axios/axios";

const useOnline = () => {
  const [ isOnline, setOnline ] = useState("checking");
  // checking / warming / waking / offline / online

  const timeoutRef = useRef(null);
  const wakingTimeoutRef = useRef(null);
  const longWaitTimeOutRef = useRef(null);

  useEffect(() => {
      const controller = new AbortController();
  
      const delays = [0, 50000, 50000];
  
      const checkServer = async (attemp = 0) => {
        if (controller.signal.aborted) return;
  
        try {
          await axiosInstance.get("/health/", {
            signal: controller.signal
          });
  
          if (!controller.signal.aborted) {
            setOnline(prev => {
              if (prev !== "online") {
                return "online";
              }
              return prev;
            });
          }
  
        } catch {
          if (controller.signal.aborted) return;
  
          if (attemp < delays.length - 1) {
            timeoutRef.current = setTimeout(() => {
              checkServer(attemp + 1);
            }, delays[attemp + 1]);
  
          } else {
            setOnline("offline");
          }
        }
      };
  
      wakingTimeoutRef.current = setTimeout(() => {
        setOnline(prev => (prev === "checking" ? "warming" : prev));
      }, 8000);
  
      longWaitTimeOutRef.current = setTimeout(() => {
        setOnline(prev => (prev === "warming" ? "waking" : prev));
      }, 40000);
  
      checkServer();
  
      return () => {
        controller.abort();
        clearTimeout(timeoutRef.current);
        clearTimeout(wakingTimeoutRef.current);
        clearTimeout(longWaitTimeOutRef.current);
      };
    }, []);

  return { isOnline }
};

export default useOnline;
