/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function (bulbs) {
  const result = new Set()
  for (let i = 0; i < bulbs.length; i++) {
    const current = bulbs[i]
    if (result.has(current)) {
      result.delete(current)
    } else {
      result.add(current)
    }
  }

  return [...result].sort((a, b) => a - b)
};
