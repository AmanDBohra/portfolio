/** Reorders a question's options the same way on every load, so the correct
 *  answer is not always in the same position. */
export function shuffleOptions<T extends { q: string; o: string[]; a: number }>(item: T): T {
  let h = 2166136261;
  for (let i = 0; i < item.q.length; i++) h = Math.imul(h ^ item.q.charCodeAt(i), 16777619);
  const rand = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h >>>= 0) / 4294967296;
  };
  const order = item.o.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...item, o: order.map((i) => item.o[i]), a: order.indexOf(item.a) };
}
