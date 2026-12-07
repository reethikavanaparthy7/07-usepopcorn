import { useEffect } from "react";

function useKey(key, callback, action) {
  useEffect(() => {
    const eventHandler = (e) => {
      if (e.code == key) {
        callback();
      }
    };
    document.addEventListener(action, eventHandler);
    return () => document.removeEventListener(action, eventHandler);
  }, [action, callback, key]);
}
export default useKey;
