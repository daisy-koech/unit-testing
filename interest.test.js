const calculateTotalInterest = require ("../src/utils")

describe("calculates total interest", () => {
 it ("calculates the total interest of a list of investments", () => {
    const investments = [
        {amount: 1000,
         annualRate: 5,
         years: 2
        },
        {amount: 2000,
         annualRate: 3,
         years: 4
        }
    ];
    const totalInterest = calculateTotalInterest(investments);
    expect(totalInterest).toBe(340);
 });
});

// edge cases
 it("returns 0 for an empty list of investments", () => {
    const investments = [];

    const totalInterest = calculateTotalInterest (investments);
    expect(totalInterest).toBe(0);
 })

 it("handles investment with zero years", () => {
    const investments = [
        {amount: 1000, annualRate: 5, years: 0}
    ];

    totalInterest = calculateTotalInterest (investments);
    expect(totalInterest).toBe(0);
 });

 it("handles an investment with 0 rate", () => {
    const investments = [
        {amount: 1000, annualRate: 0, years: 2}
    ];
    const totalInterest = calculateTotalInterest (investments);
    expect(totalInterest).toBe(0)
 });





