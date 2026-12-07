import { useEffect, useState } from "react";

export default useFetch = (url, params) => {
  let [data, setData] = useState();
  let [loading, setLoading] = useState(false);
  let [error, setError] = useState("");

  useEffect(() => {
    setLoading(false);
    setError("");
    fetch(url, params)
      .then((res) => res.json)
      .then((res) => setData(res))
      .catch((e) => {
        setError(e.message);
      })
      .finally(() => {
        setLoading(false);
      });
  });
  return [loading, data, error];
};
