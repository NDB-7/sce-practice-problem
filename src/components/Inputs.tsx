import type { StockData } from "@/App";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState, type Dispatch, type SetStateAction } from "react";

const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY;
const API_URL = `https://finnhub.io/api/v1/quote?token=${API_KEY}&symbol=`;

export default function Inputs({
  setStockData,
}: {
  setStockData: Dispatch<SetStateAction<StockData | null>>;
}) {
  const [minutes, setMinutes] = useState<number>();
  const [seconds, setSeconds] = useState<number>();
  const [symbol, setSymbol] = useState<string>();
  const [runningInterval, setRunningInterval] = useState<NodeJS.Timeout>();

  return (
    <div className="flex gap-4">
      <Input
        type="number"
        className="w-24 sm:w-32"
        placeholder="Minutes"
        min={0}
        value={minutes}
        onChange={e => {
          const value = Number(e.target.value);
          if (value <= 0) setMinutes(0);
          else setMinutes(value);
        }}
      />
      <Input
        type="number"
        className="w-24 sm:w-32"
        placeholder="Seconds"
        value={seconds}
        onChange={e => {
          const value = Number(e.target.value);
          if (value <= 0) setSeconds(0);
          else if (value >= 59) setSeconds(59);
          else setSeconds(value);
        }}
      />
      <Input
        type="text"
        className="w-24 sm:w-32 uppercase"
        placeholder="Symbol"
        value={symbol}
        onChange={e => setSymbol(e.target.value)}
      />
      <Button
        onClick={() => {
          if (
            symbol &&
            minutes != null &&
            seconds != null &&
            (minutes >= 0 || seconds >= 0)
          ) {
            if (runningInterval) clearInterval(runningInterval);
            updateStockData(symbol, setStockData)();
            setRunningInterval(
              setInterval(
                updateStockData(symbol, setStockData),
                (minutes * 60 + seconds) * 1000
              )
            );
          }
        }}
      >
        Submit
      </Button>
    </div>
  );
}

function updateStockData(
  symbol: string,
  setStockData: Dispatch<SetStateAction<StockData | null>>
) {
  // Currying
  return async () => {
    const response = await (await fetch(API_URL + symbol.toUpperCase())).json();
    const newData = {
      open: response.o,
      high: response.h,
      low: response.l,
      current: response.c,
      previousClose: response.pc,
      time: new Date().toLocaleString(),
    } as StockData[number];
    setStockData(prev => (prev ? [...prev, newData] : [newData]));
  };
}
