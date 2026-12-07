import { useEffect, useState } from "react";

const useSessionStorage = (initialState, key) => {
  const [value, setValue] = useState(function () {
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : initialState;
  });
  useEffect(() => {
    sessionStorage.setItem(key, JSON.stringify(value));
  }, [value, setValue, key]);
  return [value, setValue];
};
export default useSessionStorage;
