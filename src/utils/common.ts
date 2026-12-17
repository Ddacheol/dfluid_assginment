export function shuffle<T>(array: T[]): T[] {
  const list = [...array];

  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [list[i], list[j]] = [list[j], list[i]];
  }

  return list;
}

export const getLocalStorage = (key: string) => {
  const value = window.localStorage.getItem(key);

  return value ? JSON.parse(value) : null;
};

export const setLocalStorage = (key: string, value: unknown) => {
  window.localStorage.setItem(key, JSON.stringify(value));
};
