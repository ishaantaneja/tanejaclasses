/* Taneja Classes free notes: Classes 1-5 ("Maths Facts & Methods"). Same format as content.js. */
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// multiplication table block, computed (not typed) so every product is right
const times = (from, to) => ({
  head: ["$\\times$"].concat(range(1, 10).map(String)),
  rows: range(from, to).map((n) => ["$" + n + "$"].concat(range(1, 10).map((k) => String(n * k))))
});
const SUB = "Board-neutral: for students of all boards";
const packs = [
{
  slug: "class-1-maths-facts-and-methods",
  title: "Class 1 Maths Facts & Methods",
  sub: "Numbers, adding, taking away, shapes and more. " + SUB,
  check: false,
  note: "Parents: read each box with your child and try the examples together using fingers, beads or a number line.",
  sections: [
    { h: "Numbers 1 to 100", items: [
      ["Counting", "Count forward: 1, 2, 3, ... 100. Count backward: 20, 19, 18, ..."],
      ["Before, after, between", "Before 15 comes 14. After 15 comes 16. Between 14 and 16 is 15."],
      ["Tens and ones", "34 = 3 tens and 4 ones = 30 + 4"],
      ["Comparing", "Use $>$ (greater than), $<$ (less than), $=$ (equal to).\nExample: $27 > 19$, $8 < 12$, $10 = 10$"],
      ["Ordinal numbers", "1st first, 2nd second, 3rd third, 4th fourth, 5th fifth ... 10th tenth"],
      ["Even and odd", "Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9."]
    ]},
    { h: "Skip counting", items: [
      ["By 2s", "2, 4, 6, 8, 10, 12, 14, 16, 18, 20"],
      ["By 5s", "5, 10, 15, 20, 25, 30, 35, 40, 45, 50"],
      ["By 10s", "10, 20, 30, 40, 50, 60, 70, 80, 90, 100"]
    ]},
    { h: "Addition (putting together)", items: [
      ["Count on", "Start from the bigger number and count on.\n$6 + 3$: start at 6, count 7, 8, 9. So $6 + 3 = 9$"],
      ["Make a ten", "$8 + 6$: $8 + 2 = 10$, then $10 + 4 = 14$. So $8 + 6 = 14$"],
      ["Order does not matter", "$3 + 5 = 5 + 3 = 8$"],
      ["Adding zero", "$7 + 0 = 7$"],
      ["Adding tens", "$20 + 30 = 50$ (2 tens + 3 tens = 5 tens)"]
    ]},
    { h: "Subtraction (taking away)", items: [
      ["Count back", "$9 - 4$: start at 9, count back 8, 7, 6, 5. So $9 - 4 = 5$"],
      ["Check with adding", "$15 - 7 = 8$ because $8 + 7 = 15$"],
      ["Taking away zero or all", "$6 - 0 = 6$ and $6 - 6 = 0$"]
    ]},
    { h: "Shapes", items: [
      ["Flat shapes", "Circle (round, no corners), triangle (3 sides, 3 corners), square (4 equal sides), rectangle (4 sides, opposite sides equal)"],
      ["Solid shapes", "Ball: sphere. Dice: cube. Pipe or tin: cylinder. Ice-cream cone: cone."],
      ["Patterns", "Find what repeats: red, blue, red, blue, ... next is red."]
    ]},
    { h: "Measurement, time and money", items: [
      ["Compare", "Longer / shorter, taller / shorter, heavier / lighter, more / less"],
      ["Time of day", "Morning, afternoon, evening, night"],
      ["Days of the week (7)", "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday"],
      ["Money", "Coins: ₹1, ₹2, ₹5, ₹10. Notes: ₹10, ₹20, ₹50, ₹100.\nExample: a ₹5 coin and a ₹2 coin make ₹7."]
    ]}
  ]
},
{
  slug: "class-2-maths-facts-and-methods",
  title: "Class 2 Maths Facts & Methods",
  sub: "Place value, carrying, borrowing, early tables, time and money. " + SUB,
  check: false,
  sections: [
    { h: "Numbers up to 999", items: [
      ["Hundreds, tens and ones", "256 = 2 hundreds + 5 tens + 6 ones = 200 + 50 + 6"],
      ["Number names", "256: two hundred fifty-six"],
      ["Comparing", "Compare hundreds first, then tens, then ones.\n$432 > 423$ (same hundreds; 3 tens is more than 2 tens)"],
      ["Even and odd", "Even numbers end in 0, 2, 4, 6, 8; odd numbers end in 1, 3, 5, 7, 9."]
    ]},
    { h: "Addition with carrying", items: [
      ["Add ones first", "$47 + 38$: ones $7 + 8 = 15$, write 5, carry 1 ten.\nTens $4 + 3 + 1 = 8$. Answer: $85$"],
      ["Check", "Estimate: $50 + 40 = 90$, so 85 is sensible."]
    ]},
    { h: "Subtraction with borrowing", items: [
      ["Borrow a ten", "$62 - 27$: 2 ones is less than 7, so borrow 1 ten: $12 - 7 = 5$.\nTens: $5 - 2 = 3$. Answer: $35$"],
      ["Check by adding", "$35 + 27 = 62$"]
    ]},
    { h: "Multiplication and division", items: [
      ["Multiplication is repeated addition", "$4 \\times 3 = 3 + 3 + 3 + 3 = 12$"],
      ["Order does not matter", "$4 \\times 3 = 3 \\times 4 = 12$"],
      ["Division is equal sharing", "12 sweets shared equally by 3 children: $12 \\div 3 = 4$ each"]
    ]},
    { h: "Tables 2 to 5", table: times(2, 5) },
    { h: "Fractions", items: [
      ["Half and quarter", "Half $\\left(\\frac{1}{2}\\right)$: 1 of 2 equal parts. Quarter $\\left(\\frac{1}{4}\\right)$: 1 of 4 equal parts.\nHalf of 10 is 5. A quarter of 8 is 2."]
    ]},
    { h: "Measurement", items: [
      ["Length", "$1\\text{ m} = 100\\text{ cm}$"],
      ["Weight", "$1\\text{ kg} = 1000\\text{ g}$"],
      ["Capacity", "$1\\text{ L} = 1000\\text{ mL}$"]
    ]},
    { h: "Time and calendar", items: [
      ["Clock", "The short hand shows the hour, the long hand shows the minutes.\n$1$ hour $= 60$ minutes; $1$ day $= 24$ hours"],
      ["Calendar", "1 week = 7 days; 1 year = 12 months.\n30 days: April, June, September, November. February: 28 days (29 in a leap year). All other months: 31 days."]
    ]},
    { h: "Money and shapes", items: [
      ["Rupees and paise", "₹1 = 100 paise.\nExample: a pencil costs ₹8 and an eraser ₹5. Total $= 8 + 5 =$ ₹13"],
      ["Sides and corners", "Triangle: 3 sides, 3 corners. Square and rectangle: 4 sides, 4 corners."],
      ["Solid shapes", "A cube has 6 flat faces. A sphere has no flat face."]
    ]}
  ]
},
{
  slug: "class-3-maths-facts-and-methods",
  title: "Class 3 Maths Facts & Methods",
  sub: "4-digit numbers, tables to 10, division, fractions and measurement. " + SUB,
  check: false,
  sections: [
    { h: "Numbers up to 9,999", items: [
      ["Place value", "4,325 = 4 thousands + 3 hundreds + 2 tens + 5 ones = 4000 + 300 + 20 + 5"],
      ["Rounding to the nearest 10", "Look at the ones digit: 0–4 round down, 5–9 round up.\n$47 \\to 50$, $43 \\to 40$, $45 \\to 50$"],
      ["Greatest and smallest", "Greatest 4-digit number: 9,999. Smallest 4-digit number: 1,000."]
    ]},
    { h: "Adding and subtracting", items: [
      ["Addition", "$2456 + 1378 = 3834$ (add ones, tens, hundreds, thousands, carrying when a column reaches 10)"],
      ["Subtraction", "$5000 - 2367 = 2633$\nCheck: $2633 + 2367 = 5000$"]
    ]},
    { h: "Multiplication tables 2 to 10", table: times(2, 10) },
    { h: "Multiplying and dividing", items: [
      ["2-digit by 1-digit", "$23 \\times 4$: $20 \\times 4 = 80$, $3 \\times 4 = 12$, $80 + 12 = 92$"],
      ["Multiplying by 10", "Put a zero at the end: $36 \\times 10 = 360$"],
      ["Division with remainder", "$17 \\div 5 = 3$ remainder $2$, because $5 \\times 3 + 2 = 17$"],
      ["Division facts", "Every table gives division facts: $7 \\times 8 = 56$, so $56 \\div 8 = 7$ and $56 \\div 7 = 8$"]
    ]},
    { h: "Fractions", items: [
      ["Parts of a whole", "$\\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}$: the bottom number (denominator) is the number of equal parts; the top number (numerator) is how many we take."],
      ["Fraction of a number", "$\\frac{1}{4}$ of 12 $= 12 \\div 4 = 3$"]
    ]},
    { h: "Measurement", items: [
      ["Length", "$1\\text{ km} = 1000\\text{ m}$, $1\\text{ m} = 100\\text{ cm}$"],
      ["Weight and capacity", "$1\\text{ kg} = 1000\\text{ g}$, $1\\text{ L} = 1000\\text{ mL}$"],
      ["Perimeter", "Perimeter is the distance around a shape: add all the sides.\nRectangle 5 cm by 3 cm: $5 + 3 + 5 + 3 = 16$ cm"]
    ]},
    { h: "Time, money and data", items: [
      ["Time", "a.m.: midnight to noon; p.m.: noon to midnight.\n1 year = 12 months = 365 days (366 in a leap year)"],
      ["Money", "₹1 = 100 paise. A bill: 2 notebooks at ₹25 each $= 2 \\times 25 =$ ₹50"],
      ["Tally marks", "Draw four lines, then a fifth line across them to make a group of 5. Count the groups in fives."]
    ]}
  ]
},
{
  slug: "class-4-maths-facts-and-methods",
  title: "Class 4 Maths Facts & Methods",
  sub: "5-digit numbers, long multiplication and division, fractions, decimals and geometry. " + SUB,
  check: false,
  sections: [
    { h: "Large numbers", items: [
      ["Up to 99,999", "45,678 = 4 ten-thousands + 5 thousands + 6 hundreds + 7 tens + 8 ones\nForty-five thousand six hundred seventy-eight"],
      ["Rounding", "To the nearest 100: look at the tens digit. $3{,}462 \\to 3{,}500$, $3{,}438 \\to 3{,}400$"],
      ["Roman numerals", "I = 1, V = 5, X = 10, L = 50, C = 100. A smaller numeral before a bigger one is subtracted: IV = 4, IX = 9, XL = 40. Example: XXVII = 27"]
    ]},
    { h: "Multiplication and division", items: [
      ["3-digit by 2-digit", "$245 \\times 23$: $245 \\times 20 = 4900$ and $245 \\times 3 = 735$. Total $= 5635$"],
      ["Long division", "$936 \\div 4 = 234$. Check: $234 \\times 4 = 936$"],
      ["With remainder", "$100 \\div 7 = 14$ remainder $2$, because $7 \\times 14 + 2 = 100$"]
    ]},
    { h: "Factors and multiples", items: [
      ["Factors", "Numbers that divide exactly. Factors of 12: 1, 2, 3, 4, 6, 12"],
      ["Multiples", "Multiples of 4: 4, 8, 12, 16, 20, ..."]
    ]},
    { h: "Fractions and decimals", items: [
      ["Equivalent fractions", "$\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6} = \\frac{4}{8}$ (multiply top and bottom by the same number)"],
      ["Like fractions", "Same denominator: add the numerators. $\\frac{2}{7} + \\frac{3}{7} = \\frac{5}{7}$"],
      ["Comparing", "Same denominator: bigger numerator is bigger. $\\frac{5}{8} > \\frac{3}{8}$"],
      ["Decimals", "$0.5 = \\frac{5}{10} = \\frac{1}{2}$; $0.25 = \\frac{25}{100} = \\frac{1}{4}$\nIn 3.7, 3 is ones and 7 is tenths."]
    ]},
    { h: "Measurement and time", items: [
      ["Length", "$1\\text{ cm} = 10\\text{ mm}$, $1\\text{ m} = 100\\text{ cm}$, $1\\text{ km} = 1000\\text{ m}$"],
      ["24-hour clock", "15:30 = 3:30 p.m.; 09:15 = 9:15 a.m. For hours 13 to 23, subtract 12 and write p.m."]
    ]},
    { h: "Geometry", items: [
      ["Perimeter", "Rectangle: $2 \\times (\\text{length} + \\text{breadth})$. Square: $4 \\times \\text{side}$"],
      ["Area", "Count the unit squares inside. Rectangle: $\\text{length} \\times \\text{breadth}$.\n6 cm by 4 cm: area $= 24\\text{ cm}^2$, perimeter $= 2 \\times (6 + 4) = 20$ cm"],
      ["Angles", "A right angle is $90^\\circ$, like the corner of a book."],
      ["Circle", "Centre, radius, diameter. Diameter $= 2 \\times$ radius"],
      ["Symmetry", "A line of symmetry folds a shape into two matching halves. A square has 4."]
    ]},
    { h: "Tables 11 to 15", table: times(11, 15) }
  ]
},
{
  slug: "class-5-maths-facts-and-methods",
  title: "Class 5 Maths Facts & Methods",
  sub: "Lakhs and crores, HCF and LCM, fractions, decimals, percentages, area and volume. " + SUB,
  check: false,
  sections: [
    { h: "Large numbers", items: [
      ["Indian system", "1,00,000 = 1 lakh; 10,00,000 = 10 lakh; 1,00,00,000 = 1 crore"],
      ["International system", "100,000 = one hundred thousand; 1,000,000 = one million (= 10 lakh)"],
      ["Example", "4,52,36,108: four crore fifty-two lakh thirty-six thousand one hundred eight"]
    ]},
    { h: "Factors, multiples, HCF and LCM", items: [
      ["Prime numbers", "Exactly two factors, 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, ... (1 is neither prime nor composite)"],
      ["Divisibility rules", "By 2: last digit even. By 3: digit sum divisible by 3. By 5: ends in 0 or 5. By 9: digit sum divisible by 9. By 10: ends in 0."],
      ["HCF and LCM", "12 and 18: HCF $= 6$ (biggest common factor), LCM $= 36$ (smallest common multiple)"]
    ]},
    { h: "Fractions", items: [
      ["Mixed numbers", "$\\frac{7}{4} = 1\\frac{3}{4}$ because $7 = 4 \\times 1 + 3$"],
      ["Unlike fractions", "Make the denominators the same: $\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$"],
      ["Multiplying", "Top times top, bottom times bottom: $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2}$"],
      ["Simplest form", "Divide top and bottom by their HCF: $\\frac{12}{18} = \\frac{2}{3}$"]
    ]},
    { h: "Decimals and percentages", items: [
      ["Adding decimals", "Line up the decimal points: $2.75 + 1.5 = 4.25$"],
      ["Multiplying by 10, 100", "Move the point right: $3.45 \\times 10 = 34.5$, $3.45 \\times 100 = 345$"],
      ["Percent means out of 100", "$25\\% = \\frac{25}{100} = \\frac{1}{4} = 0.25$"],
      ["Percentage of a number", "$20\\%$ of 150 $= \\frac{20}{100} \\times 150 = 30$"]
    ]},
    { h: "Measurement and geometry", items: [
      ["Area and perimeter", "Rectangle 8 m by 5 m: area $= 8 \\times 5 = 40\\text{ m}^2$; perimeter $= 2 \\times (8 + 5) = 26$ m"],
      ["Volume of a cuboid", "$\\text{length} \\times \\text{breadth} \\times \\text{height}$. A $2 \\times 3 \\times 4$ box of unit cubes holds $24$ cubes."],
      ["Angles", "Acute: less than $90^\\circ$. Right: $90^\\circ$. Obtuse: between $90^\\circ$ and $180^\\circ$. Straight: $180^\\circ$."],
      ["Triangle", "The three angles of a triangle add up to $180^\\circ$. If two are $60^\\circ$ and $70^\\circ$, the third is $50^\\circ$."]
    ]},
    { h: "Time, money and data", items: [
      ["Time taken", "9:45 a.m. to 1:15 p.m.: 9:45 to 12:45 is 3 h, then 30 min more. Total: 3 h 30 min"],
      ["Unitary method", "5 pens cost ₹60, so 1 pen costs $60 \\div 5 =$ ₹12 and 8 pens cost $8 \\times 12 =$ ₹96"],
      ["Average", "Add the values and divide by how many. Average of 4, 6 and 8 $= \\frac{4 + 6 + 8}{3} = 6$"],
      ["Graphs", "Bar graphs compare amounts; pie charts show parts of a whole."]
    ]}
  ]
}
];
// wide tables (more than 3 columns) go last so the two-column text flows without gaps
const wide = (sec) => !!(sec.table && sec.table.head.length > 3);
module.exports = packs.map((p) => Object.assign({}, p, { sections: p.sections.filter((x) => !wide(x)).concat(p.sections.filter(wide)) }));
