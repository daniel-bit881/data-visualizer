const d3 = require('d3');
const { createScale, renderAxis } = require('./utils/axis');

function visualizeData(data) {
  const margin = { top: 20, right: 20, bottom: 30, left: 40 };
  const width = 500 - margin.left - margin.right;
  const height = 300 - margin.top - margin.bottom;

  const svg = d3.select('body').append('svg').attr('width', width + margin.left + margin.right).attr('height', height + margin.top + margin.bottom).append('g').attr('transform', `translate(${margin.left}, ${margin.top})`);

  const xScale = createScale([0, d3.max(data, d => d.x)], [0, width]);
  const xAxis = renderAxis(xScale);
  svg.append('g').attr('transform', `translate(0, ${height})`).call(xAxis);
}

module.exports = visualizeData;