const capitalize = require('./capitalize');
const reverse = require('./reverseString');
const calculator = require('./calculator');
const caesarCipher = require('./caesarCipher');
const analyzeArray = require('./analyzeArray');

test('takes a string and capitalizes first letter', () => {
	expect(capitalize('string')).toBe('String');
});

test('takes a string and reverses it', () => {
	expect(reverse('word')).toBe('drow');
});

describe('has a calculator object with four functions', () => {
	test('Add two numbers', () => {
		expect(calculator.add(2, 2)).toBe(4);
	});

	test('Subtract two numbers', () => {
		expect(calculator.subtract(1, 2)).toBe(-1);
	});

	test('Divide two numbers', () => {
		expect(calculator.divide(1, 2)).toBe(0.5);
	});

	test('Multiply two numbers', () => {
		expect(calculator.multiply(2, 2)).toBe(4);
	});
});

test('takes a word and shift factor and returns it with each char shifted', () => {
	expect(caesarCipher('agoth', 4)).toBe('eksxl');
});


test(" takes an array and returns object with correct info", () => {
        expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
            average: 4,
            min: 1,
            max: 8,
            length: 6
        });
});