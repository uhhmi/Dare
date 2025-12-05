import { useEffect } from "react";

import Loading from "../components/utils/Loading.jsx"

function PopUpCloser() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const provider = params.get("state");

    console.log(code);

    if (code) {
      window.opener.postMessage(
        { provider, code },
        import.meta.env.VITE_DOMAIN
      );
      window.close();
    }
  }, []);

  return <Loading />;
}

export default PopUpCloser;
