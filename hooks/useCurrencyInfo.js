import { useState, useEffect } from "react";

function useCurrencyInfo(curr) {
  const [data, setData] = useState({});
  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${curr}.json`,
    )
      .then((res) => {
        if (!res.ok) throw new Error("Something went wrong while fetching currency rates");
        return res.json();
      })
      .then((data) => setData(data[curr]))
      .catch((err) => {
        console.error(err);
        setData({});
      });
  }, [curr]);
  return data;
}

export default useCurrencyInfo;
