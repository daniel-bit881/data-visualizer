const d3 = require('d3');

function createScale(domain, range) {
  // memoize scales to improve performance
  const scaleCache = {};
  if (!scaleCache[domain.join(',') + range.join(',')]) {
    scaleCache[domain.join(',') + range.join(',')] = d3.scaleLinear().domain(domain).range(range);
  }
  return scaleCache[domain.join(',') + range.join(',')];
}

function renderAxis(scale) {
  const axis = d3.axisBottom(scale);
  // render axis
  return axis;
}

module.exports = { createScale, renderAxis };