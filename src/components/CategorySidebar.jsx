import React from 'react';

function CategorySidebar({ categories, activeCategory, onCategorySelect }) {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-3">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategorySelect(category.id)}
          className={`rounded-3xl px-4 py-3 text-sm font-medium transition ${
            activeCategory === category.id
              ? 'bg-orange-500 text-slate-950'
              : 'bg-white/5 text-slate-200 hover:bg-white/10'
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

export default CategorySidebar;
