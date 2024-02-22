// Import required modules
const d3 = require('d3');

// Define the main function
function main() {
	// Create a simple chart
	const chart = d3.select('body')
		.append('svg')
		.attr('width', 500)
		.attr('height', 500);
	console.log('Chart created');
}

// Run the main function
main();