import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import initialCategories from '../data/dashboard.json' with { type: 'json' };

export const freshCategories = () => structuredClone(initialCategories);

export function findWidgets(categories, query) {
  const term = query.trim().toLowerCase();
  return categories.flatMap(category =>
    category.widgets.filter(widget =>
      !term || [widget.name, widget.text, category.name].some(value => value.toLowerCase().includes(term))
    ).map(widget => ({ ...widget, categoryId: category.id, categoryName: category.name }))
  );
}

export function addWidgetTo(categories, categoryId, name, text, id = globalThis.crypto.randomUUID()) {
  const cleanName = name.trim();
  const cleanText = text.trim();
  if (!cleanName || !cleanText || cleanName.length > 80 || cleanText.length > 500) return categories;
  return categories.map(category => category.id !== categoryId ? category : ({
    ...category, widgets: [...category.widgets, { id, name: cleanName, text: cleanText, type: 'text', enabled: true }]
  }));
}

export function toggleWidgetIn(categories, categoryId, widgetId, enabled) {
  return categories.map(category => category.id !== categoryId ? category : ({
    ...category, widgets: category.widgets.map(widget => widget.id !== widgetId ? widget : { ...widget, enabled })
  }));
}

export const useDashboardStore = create(persist(
  (set) => ({
    categories: freshCategories(),
    addWidget: (categoryId, name, text) => set(state => ({ categories: addWidgetTo(state.categories, categoryId, name, text) })),
    setVisibility: (categoryId, widgetId, enabled) => set(state => ({ categories: toggleWidgetIn(state.categories, categoryId, widgetId, enabled) })),
    saveLayout: categories => set({ categories }),
    resetLayout: () => set({ categories: freshCategories() })
  }),
  { name: 'cnapp-dashboard-v1', storage: createJSONStorage(() => localStorage), partialize: state => ({ categories: state.categories }) }
));
