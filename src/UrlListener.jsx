import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const UrlListener = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleUrlOpen = (event) => {
      const url = event.url;

      if (url.includes("capacitor://success")) {
        navigate("/payment-success");
      } else if (url.includes("capacitor://fail")) {
        navigate("/payment-fail");
      } else if (url.includes("capacitor://cancel")) {
        navigate("/payment-cancel");
      }
    };

    window.addEventListener("appUrlOpen", handleUrlOpen);
    return () => window.removeEventListener("appUrlOpen", handleUrlOpen);
  }, [navigate]);

  return null;
};

export default UrlListener;
