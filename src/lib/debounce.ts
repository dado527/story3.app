export function debounce<T extends (...args: any[]) => void>(fn: T, delay = 500) {
  let t: any;
  return (...args: Parameters<T>) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
}
