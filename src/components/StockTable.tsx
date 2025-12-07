import type { StockData } from "@/App";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export default function StockTable({ stockData }: { stockData: StockData }) {
  return (
    <Table className="w-full max-w-2xl relative left-1/2 -translate-x-1/2">
      <TableCaption>A list of your retrieved stock data.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Open Price</TableHead>
          <TableHead>High Price</TableHead>
          <TableHead>Low Price</TableHead>
          <TableHead>Current Price</TableHead>
          <TableHead>Previous Close Price</TableHead>
          <TableHead>Time</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {stockData.map(({ open, high, low, current, previousClose, time }) => (
          <TableRow key={time}>
            <TableCell>{open}</TableCell>
            <TableCell>{high}</TableCell>
            <TableCell>{low}</TableCell>
            <TableCell>{current}</TableCell>
            <TableCell>{previousClose}</TableCell>
            <TableCell>{time}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
