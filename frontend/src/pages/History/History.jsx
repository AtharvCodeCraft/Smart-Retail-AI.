import DashboardLayout from "../../layouts/DashboardLayout";

import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import HistoryTable from "./components/HistoryTable";
import Pagination from "./components/Pagination";

export default function History() {
  return (
    <DashboardLayout>

      <h1 className="text-4xl font-bold">
        Prediction History
      </h1>

      <SearchBar />

      <FilterBar />

      <HistoryTable />

      <Pagination />

    </DashboardLayout>
  );
}