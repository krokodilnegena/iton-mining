import { Link, useNavigate } from "react-router-dom";
import { ScrollSmoother } from "gsap/ScrollSmoother";

export function SmoothLink({
  to,
  children,
  onClick,
  target,
  cls,
  ...props
}) {
  const navigate = useNavigate();

  const handleClick = (event) => {
    // Не ломаем ctrl+click, cmd+click, открытие в новой вкладке и т.д.
    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      target === "_blank"
    ) {
      return;
    }

    event.preventDefault();

    onClick?.(event);

    const smoother = ScrollSmoother.get();

    if (smoother) {
      // ВАЖНО: сначала начинаем scroll
      smoother.scrollTo(0, true);
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }

    // И практически одновременно меняем страницу
    navigate(to);
  };

  return (
    <Link
      to={to}
      target={target}
      {...props}
      onClick={handleClick}
      className={cls}
    >
      {children}
    </Link>
  );
}