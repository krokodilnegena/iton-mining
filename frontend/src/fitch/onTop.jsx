import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function OnTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const smoother = ScrollSmoother.get();

    requestAnimationFrame(() => {
      ScrollTrigger.refresh(true);

      if (smoother) {
        // SmoothLink уже мог отправить native scroll в 0.
        // Тогда повторно анимацию не запускаем.
        if (smoother.scrollTop() > 1) {
          smoother.scrollTo(0, true);
        }
      } else if (window.scrollY > 1) {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    });
  }, [pathname]);

  return null;
}