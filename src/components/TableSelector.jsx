import React from 'react';

function TableSelector({ tables, selectedTable, onSelectTable }) {
  return (
    <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">Tables</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Select a table</h2>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <span className="inline-flex h-3 w-3 rounded-full bg-emerald-400" /> Free
          <span className="inline-flex h-3 w-3 rounded-full bg-rose-500" /> Occupied
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {tables.map((table) => {
          const isSelected = table.id === selectedTable;
          const isOccupied = table.status === 'occupied';
          const labelColor = isOccupied ? 'text-rose-400' : 'text-emerald-400';
          const selectedClass = isSelected ? 'ring-2 ring-orange-400' : '';

          return (
            <button
              key={table.id}
              type="button"
              onClick={() => onSelectTable(table.id)}
              className={`group flex items-center justify-between gap-3 rounded-[28px] border px-4 py-4 text-left transition ${selectedClass} ${isOccupied ? 'border-rose-500/30 bg-rose-500/5 hover:border-rose-400/50' : 'border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-400/50'}`}
            >
              <div>
                <div className={`text-base font-semibold ${isOccupied ? 'text-white' : 'text-slate-100'}`}>{table.id}</div>
                <div className={`mt-1 text-sm ${labelColor}`}>{isOccupied ? 'Occupied' : 'Free'}</div>
                {isSelected && (
                  <div className="mt-2 inline-flex rounded-full bg-slate-900/80 px-2 py-1 text-xs uppercase tracking-[0.2em] text-orange-300">
                    Selected
                  </div>
                )}
              </div>
              <span className={`inline-flex h-3 w-3 rounded-full ${isOccupied ? 'bg-rose-500' : 'bg-emerald-400'}`} />
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TableSelector;
