import { useEffect } from "react";
import { App as CapApp } from "@capacitor/app";
import { useNavigate } from "react-router-dom";

function DeepLinkHandler() {
  const navigate = useNavigate();

  useEffect(() => {
    let listener;

    const setupListener = async () => {
      listener = await CapApp.addListener("appUrlOpen", (event) => {
        console.log("App opened via URL:", event.url);

        try {
          const url = new URL(event.url);
          const path = url.pathname; // /open/home

          if (path.startsWith("/open")) {
            const route = path.replace("/open", "") || "/";
            navigate(route);
          }
        } catch (err) {
          console.error("Invalid URL:", event.url, err);
        }
      });
    };

    setupListener();

    return () => {
      if (listener) {
        listener.remove(); // ✅ now works
      }
    };
  }, [navigate]);

  return null;
}

export default DeepLinkHandler;
