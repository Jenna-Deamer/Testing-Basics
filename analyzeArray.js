function analyzeArray(arr) {
	if (!arr.length || !Array.isArray(arr)) {
		return null;
	}
	let average = arr.reduce((acc, currentValue) => acc + currentValue, 0);
	average = average / arr.length;
	let min = arr.reduce((acc, curr) => (curr < acc ? curr : acc));
	let max = arr.reduce((acc, curr) => (curr > acc ? curr : acc));
	let length = arr.length;

	return arrData = {
		average: average,
		length: length,
		min: min,
		max: max,
	};
}

module.exports = analyzeArray;
