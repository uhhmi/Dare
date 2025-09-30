import { useState, useEffect } from "react";

const useVisible = () => {
  const [ lastScrollY, setLastScrollY ] = useState(0);
  const [ visible, setVisible ] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 0) {
        setVisible("true");
        return;
      };

      setVisible(currentScrollY < lastScrollY);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, setVisible])

  return visible;
};

export default useVisible;