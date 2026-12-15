import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { createHomeScrollController } from "../lib/homeScroll";

export default function HomeScrollReset() {
  const { pathname } = useLocation();
  const controller = useRef(null);
  useLayoutEffect(() => {
    controller.current = createHomeScrollController(window);
    return () => { controller.current.dispose(); controller.current = null; };
  }, []);
  useLayoutEffect(() => {
    controller.current?.routeChanged(pathname);
  }, [pathname]);
  return null;
}
