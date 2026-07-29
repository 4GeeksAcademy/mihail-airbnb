"use client";

type ResultsHeaderProps = {
  count: number;
  sortOrder: "asc" | "desc";
  onChangeSort: (value: "asc" | "desc") => void;
};

export const ResultsHeader = ({
  count,
  sortOrder,
  onChangeSort,
}: ResultsHeaderProps) => {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <p className="text-sm text-muted">{count} stays found</p>
      <label className="flex items-center gap-2 text-sm">
        Sort
        <select
          value={sortOrder}
          onChange={(event) => onChangeSort(event.target.value as "asc" | "desc")}
          className="rounded-lg border border-zinc-300 bg-white px-2 py-1"
        >
          <option value="asc">Ascending price</option>
          <option value="desc">Descending price</option>
        </select>
      </label>
    </div>
  );
};
