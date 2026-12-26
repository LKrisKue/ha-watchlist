/** The list with one item moved to another place */
export const moved = <T>(list: readonly T[], from: number, to: number): T[] => {
  const result = [...list];
  result.splice(to, 0, ...result.splice(from, 1));
  return result;
};

/** Place for a dragged row whose centre is at `centre`; `rows` are the resting places of all rows */
export const placeAt = (rows: readonly { top: number; height: number }[], from: number, centre: number): number => {
  let to = from;
  while (to > 0 && centre < rows[to - 1].top + rows[to - 1].height / 2) to--;
  while (to < rows.length - 1 && centre > rows[to + 1].top + rows[to + 1].height / 2) to++;
  return to;
};
