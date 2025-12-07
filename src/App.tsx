import { useState } from "react";
import StockTable from "./components/StockTable";
import Inputs from "./components/Inputs";

export type StockData = {
  open: number;
  high: number;
  low: number;
  current: number;
  previousClose: number;
  time: string;
}[];

export default function App() {
  const [stockData, setStockData] = useState<StockData | null>(null);

  return (
    <div className="w-full flex flex-col items-center pt-6 gap-6">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-2xl font-bold">Financial Advising App</h1>
        <p>Practice Problem for SCE</p>
      </div>
      <Inputs setStockData={setStockData} />
      {stockData && <StockTable stockData={stockData} />}
    </div>
  );
}
