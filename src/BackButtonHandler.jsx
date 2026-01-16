import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { App as CapacitorApp } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";

const BackButtonHandler = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const sub = CapacitorApp.addListener("backButton", () => {
      const exitRoutes = ["/", "/home"];

      if (exitRoutes.includes(location.pathname)) {
        CapacitorApp.exitApp(); // Exit app
      } else {
        navigate(-1); // Go back
      }
    });

    return () => sub.remove();
  }, [navigate, location.pathname]);

  return null;
};

export default BackButtonHandler;
