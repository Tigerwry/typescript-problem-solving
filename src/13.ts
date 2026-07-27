const paragraph: string = "A Core i7 laptop price is 85000 tk and a gaming mouse price is 2500 tk. If I buy the laptop and 1 piece of mouse, what will be my total cost after giving 15% discount?";
const matches = paragraph.match(/\b\d+\b/g) || [];
const laptopPrice = Number(matches[0]);
const mousePrice = Number(matches[1]);
const mouseCount = Number(matches[2]);
const total = laptopPrice + mousePrice * mouseCount;
const discount = total * 15 / 100;
const finalCost = total - discount;
console.log(finalCost + ' tk');
