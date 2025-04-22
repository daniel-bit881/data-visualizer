const d3 = require('d3');

function getAxis(scale, orientation) {
    if (orientation === 'bottom') {
        return d3.axisBottom(scale);
    } else if (orientation === 'left') {
        return d3.axisLeft(scale);
    }
}

module.exports = getAxis;