import { useEffect } from "react";

export const useClickOutside = (
  ref: any,
  func: () => void,
  renderFunction: boolean
) => {
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      //@ts-ignore
      if (
        ref.current &&
        !ref.current.contains(event.target) &&
        renderFunction
      ) {
        setTimeout(() => {
          func();
        }, 0);
      }
    };
    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, [func, ref, renderFunction]);
};
