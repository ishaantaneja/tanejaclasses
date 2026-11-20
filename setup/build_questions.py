#!/usr/bin/env python3
"""Builds assets/diagnostic-bank.js for the Free Maths Diagnostic Test.

Every question carries an answer computed here in Python (independently of the
option marked correct). The script fails if, for any question, the computed
answer does not match exactly one option. Run:  python3 setup/build_questions.py
"""
import json, math, random, sys
from fractions import Fraction as F
from itertools import permutations
from math import comb, factorial, gcd
import sympy as sp

x = sp.symbols('x')
Q = []  # (band, topic, text, [(label, value)], computed_answer)

def q(band, topic, text, opts, ans):
    Q.append((band, topic, text, opts, ans))

def mins(h, m): return h * 60 + m
def clock(t):
    h, m = divmod(t, 60); suf = 'AM' if h < 12 else 'PM'; h = h % 12 or 12
    return f"{h}:{m:02d} {suf}"

# ---------------- Class 1–5 ----------------
B = 'c15'
q(B,'Numbers','Which number is the greatest?',[('589',589),('598',598),('958',958),('895',895)],max(589,598,958,895))
q(B,'Addition','45 + 38 = ?',[('73',73),('83',83),('713',713),('93',93)],45+38)
q(B,'Subtraction','100 − 37 = ?',[('73',73),('63',63),('67',67),('137',137)],100-37)
q(B,'Multiplication','8 × 7 = ?',[('54',54),('56',56),('48',48),('63',63)],8*7)
q(B,'Fractions','What is half of 30?',[('15',15),('60',60),('10',10),('20',20)],F(30,2))
q(B,'Place value','What is the place value of 6 in 46,215?',[('6',6),('600',600),('6,000',6000),('60,000',60000)],6*10**(len('46215')-1-'46215'.index('6')))
q(B,'Patterns','What comes next? 3, 7, 11, 15, __',[('18',18),('19',19),('20',20),('21',21)],15+(7-3))
q(B,'Time','A film starts at 2:45 PM and lasts 1 hour 30 minutes. When does it end?',
  [('4:15 PM','4:15 PM'),('4:05 PM','4:05 PM'),('3:15 PM','3:15 PM'),('4:45 PM','4:45 PM')],clock(mins(14,45)+90))
q(B,'Money','One pencil costs ₹12. How much do 15 pencils cost?',[('₹170',170),('₹180',180),('₹190',190),('₹150',150)],12*15)
q(B,'Multiplication','36 × 24 = ?',[('864',864),('854',854),('764',764),('744',744)],36*24)
q(B,'Division','756 ÷ 7 = ?',[('108',108),('18',18),('106',106),('118',118)],F(756,7))
q(B,'Fractions','Which fraction is equal to 3/4?',[('6/9',F(6,9)),('9/12',F(9,12)),('8/12',F(8,12)),('3/8',F(3,8))],F(3,4))
q(B,'Decimals','0.5 + 0.25 = ?',[('0.30',F(3,10)),('0.75',F(3,4)),('0.525',F(525,1000)),('0.7',F(7,10))],F(1,2)+F(1,4))
q(B,'Measurement','How many centimetres are there in 3.5 metres?',[('35 cm',35),('305 cm',305),('350 cm',350),('3,500 cm',3500)],F(35,10)*100)
q(B,'Geometry','A rectangle is 8 cm long and 5 cm wide. What is its perimeter?',[('13 cm',13),('26 cm',26),('40 cm',40),('30 cm',30)],2*(8+5))

# ---------------- Class 6–8 ----------------
B = 'c68'
q(B,'Integers','(−8) + 5 − (−3) = ?',[('0',0),('−6',-6),('6',6),('−10',-10)],(-8)+5-(-3))
q(B,'Integers','(−6) × (−4) ÷ 3 = ?',[('8',8),('−8',-8),('6',6),('−6',-6)],F((-6)*(-4),3))
q(B,'Fractions','2/3 + 1/4 = ?',[('3/7',F(3,7)),('11/12',F(11,12)),('3/12',F(3,12)),('5/6',F(5,6))],F(2,3)+F(1,4))
q(B,'Decimals','1.2 × 0.3 = ?',[('3.6',F(36,10)),('0.36',F(36,100)),('0.036',F(36,1000)),('1.5',F(15,10))],F(12,10)*F(3,10))
q(B,'HCF and LCM','What is the LCM of 12 and 18?',[('6',6),('36',36),('72',72),('216',216)],12*18//gcd(12,18))
q(B,'Ratio','₹840 is shared in the ratio 3 : 4. What is the larger share?',[('₹360',360),('₹420',420),('₹480',480),('₹560',560)],F(840*4,7))
q(B,'Percentages','What is 15% of 240?',[('24',24),('36',36),('30',30),('48',48)],F(15,100)*240)
q(B,'Linear equations','Solve: 3x − 7 = 11',[('x = 6',6),('x = 4',4),('x = 7',7),('x = 18',18)],sp.solve(3*x-7-11,x)[0])
a_, b_ = sp.symbols('a b')
q(B,'Algebraic expressions','Simplify: 4a + 3b − 2a + b',[('2a + 4b',2*a_+4*b_),('6a + 4b',6*a_+4*b_),('2a + 2b',2*a_+2*b_),('6ab',6*a_*b_)],4*a_+3*b_-2*a_+b_)
q(B,'Exponents','2³ × 2⁴ = ?',[('2⁷',2**7),('2¹²',2**12),('4⁷',4**7),('2¹',2)],2**3*2**4)
q(B,'Angles and triangles','Two angles of a triangle are 50° and 60°. What is the third angle?',[('60°',60),('70°',70),('80°',80),('90°',90)],180-50-60)
q(B,'Mensuration','What is the area of a triangle with base 10 cm and height 6 cm?',[('60 cm²',60),('30 cm²',30),('16 cm²',16),('32 cm²',32)],F(1,2)*10*6)
q(B,'Circles','What is the circumference of a circle of radius 7 cm? (Take π = 22/7)',[('22 cm',22),('44 cm',44),('154 cm',154),('88 cm',88)],2*F(22,7)*7)
q(B,'Squares and roots','√196 = ?',[('13',13),('14',14),('16',16),('98',98)],math.isqrt(196) if math.isqrt(196)**2==196 else None)
q(B,'Data handling','What is the mean of 4, 8, 6, 10 and 7?',[('6',6),('7',7),('8',8),('35',35)],F(4+8+6+10+7,5))

# ---------------- Class 9–10 ----------------
B = 'c910'
def is_irr(e): return not sp.nsimplify(e).is_rational
q(B,'Number systems','Which of these is irrational?',[('√16','sqrt16'),('0.75','0.75'),('√2','sqrt2'),('22/7','22/7')],
  [k for k,e in [('sqrt16',sp.sqrt(16)),('0.75',sp.Rational(3,4)),('sqrt2',sp.sqrt(2)),('22/7',sp.Rational(22,7))] if is_irr(e)][0])
q(B,'Polynomials','What are the zeros of x² − 5x + 6?',[('2 and 3',frozenset({2,3})),('−2 and −3',frozenset({-2,-3})),('1 and 6',frozenset({1,6})),('−1 and −6',frozenset({-1,-6}))],frozenset(sp.solve(x**2-5*x+6,x)))
q(B,'Polynomials','What is the remainder when x³ − 2x² + x − 5 is divided by (x − 2)?',[('−3',-3),('3',3),('−5',-5),('1',1)],sp.rem(x**3-2*x**2+x-5,x-2,x))
X,Y = sp.symbols('X Y')
s = sp.solve([X+Y-10,X-Y-4],[X,Y])
q(B,'Linear equations','If x + y = 10 and x − y = 4, then x and y are:',[('x = 7, y = 3',(7,3)),('x = 3, y = 7',(3,7)),('x = 6, y = 4',(6,4)),('x = 8, y = 2',(8,2))],(s[X],s[Y]))
d = (-4)**2-4*2*5
q(B,'Quadratic equations','The equation 2x² − 4x + 5 = 0 has:',[('Two distinct real roots','2real'),('Two equal real roots','equal'),('No real roots','none'),('Two real roots, one of them zero','zero')],'2real' if d>0 else ('equal' if d==0 else 'none'))
q(B,'Arithmetic progressions','What is the 10th term of the AP 3, 7, 11, …?',[('39',39),('43',43),('40',40),('35',35)],3+9*4)
q(B,'Arithmetic progressions','What is the sum of the first 15 terms of the AP 2, 5, 8, …?',[('345',345),('330',330),('360',360),('315',315)],sum(2+3*k for k in range(15)))
q(B,'Coordinate geometry','What is the distance between the points (1, 2) and (4, 6)?',[('5',5),('7',7),('√7',sp.sqrt(7)),('25',25)],sp.sqrt((4-1)**2+(6-2)**2))
q(B,'Coordinate geometry','What is the midpoint of (−2, 4) and (6, 0)?',[('(2, 2)',(2,2)),('(4, 4)',(4,4)),('(−4, 2)',(-4,2)),('(2, −2)',(2,-2))],(F(-2+6,2),F(4+0,2)))
th = sp.asin(sp.Rational(3,5))
q(B,'Trigonometry','If sin θ = 3/5 and θ is acute, what is tan θ?',[('4/5',F(4,5)),('3/4',F(3,4)),('4/3',F(4,3)),('5/3',F(5,3))],F(str(sp.nsimplify(sp.tan(th)))))
q(B,'Trigonometry','sin 30° + cos 60° = ?',[('1',1),('1/2',F(1,2)),('√3','sqrt3'),('√3/2','sqrt3/2')],sp.sin(sp.pi/6)+sp.cos(sp.pi/3))
q(B,'Triangles','A right-angled triangle has legs of 9 cm and 12 cm. What is its hypotenuse?',[('15 cm',15),('21 cm',21),('13 cm',13),('225 cm',225)],sp.sqrt(9**2+12**2))
q(B,'Surface area and volume','What is the volume of a cylinder with radius 7 cm and height 10 cm? (Take π = 22/7)',[('1,540 cm³',1540),('440 cm³',440),('154 cm³',154),('3,080 cm³',3080)],F(22,7)*7*7*10)
data=sorted([3,9,4,7,12,5])
q(B,'Statistics','What is the median of 3, 9, 4, 7, 12 and 5?',[('6',6),('5.5',F(11,2)),('7',7),('6.5',F(13,2))],F(data[2]+data[3],2))
q(B,'Probability','A fair die is rolled once. What is the probability of getting a prime number?',[('1/2',F(1,2)),('1/3',F(1,3)),('2/3',F(2,3)),('1/6',F(1,6))],F(sum(1 for k in range(1,7) if sp.isprime(k)),6))

# ---------------- Class 11–12 ----------------
B = 'c1112'
q(B,'Sets','If n(A) = 20, n(B) = 15 and n(A ∩ B) = 8, what is n(A ∪ B)?',[('27',27),('35',35),('43',43),('23',23)],20+15-8)
dom = sp.calculus.util.continuous_domain(sp.sqrt(x-3), x, sp.S.Reals)
q(B,'Functions','What is the domain of f(x) = √(x − 3)?',[('x ≥ 3',sp.Interval(3,sp.oo)),('x > 3',sp.Interval.open(3,sp.oo)),('x ≤ 3',sp.Interval(-sp.oo,3)),('All real numbers',sp.S.Reals)],dom)
q(B,'Trigonometry','If tan A = 1/2 and tan B = 1/3, where A and B are acute, then A + B = ?',[('π/4',sp.pi/4),('π/3',sp.pi/3),('π/6',sp.pi/6),('π/2',sp.pi/2)],sp.nsimplify(sp.atan(sp.Rational(1,2))+sp.atan(sp.Rational(1,3)),[sp.pi]))
q(B,'Complex numbers','(2 + 3i)(1 − i) = ?',[('5 + i',5+sp.I),('−1 + i',-1+sp.I),('5 − i',5-sp.I),('−1 − i',-1-sp.I)],sp.expand((2+3*sp.I)*(1-sp.I)))
q(B,'Permutations and combinations','In how many ways can the letters of the word LEVEL be arranged?',[('30',30),('60',60),('120',120),('20',20)],len(set(permutations('LEVEL'))))
q(B,'Binomial theorem','What is the coefficient of x³ in (1 + x)⁶?',[('15',15),('20',20),('6',6),('120',120)],sp.Poly(sp.expand((1+x)**6),x).coeff_monomial(x**3))
q(B,'Sequences and series','What is the 6th term of the GP 2, 6, 18, …?',[('486',486),('1,458',1458),('162',162),('729',729)],2*3**5)
q(B,'Straight lines','What is the slope of the line through (2, −1) and (5, 8)?',[('3',3),('1/3',F(1,3)),('−3',-3),('7/3',F(7,3))],F(8-(-1),5-2))
q(B,'Limits','lim (x → 2) of (x² − 4)/(x − 2) = ?',[('4',4),('0',0),('2',2),('Does not exist','dne')],sp.limit((x**2-4)/(x-2),x,2))
q(B,'Differentiation','If f(x) = x³ − 4x, what is f′(2)?',[('8',8),('0',0),('4',4),('12',12)],sp.diff(x**3-4*x,x).subs(x,2))
q(B,'Integration','∫₀² 3x² dx = ?',[('8',8),('12',12),('6',6),('4',4)],sp.integrate(3*x**2,(x,0,2)))
q(B,'Matrices and determinants','What is the determinant of the matrix [[2, 3], [1, 4]]?',[('5',5),('11',11),('−5',-5),('8',8)],sp.Matrix([[2,3],[1,4]]).det())
q(B,'Probability','Two fair coins are tossed. What is the probability of getting at least one head?',[('3/4',F(3,4)),('1/2',F(1,2)),('1/4',F(1,4)),('2/3',F(2,3))],F(sum(1 for a in 'HT' for b in 'HT' if 'H' in a+b),4))
q(B,'Vectors','What is the dot product of (1, 2, 3) and (4, −5, 6)?',[('12',12),('32',32),('−12',-12),('0',0)],sp.Matrix([1,2,3]).dot(sp.Matrix([4,-5,6])))
q(B,'Applications of derivatives','What is the maximum value of f(x) = −x² + 6x + 1?',[('10',10),('9',9),('3',3),('1',1)],sp.maximum(-x**2+6*x+1,x))

# ---------------- IIT JEE ----------------
B = 'jee'
al,be = sp.symbols('al be')
r = sp.solve(x**2-5*x+3,x)
q(B,'Quadratic equations','If α and β are the roots of x² − 5x + 3 = 0, what is α² + β²?',[('19',19),('25',25),('31',31),('22',22)],sp.simplify(r[0]**2+r[1]**2))
q(B,'Sequences and series','What is the sum of the infinite GP 1 + 1/3 + 1/9 + …?',[('3/2',F(3,2)),('4/3',F(4,3)),('2',2),('3',3)],sp.summation(sp.Rational(1,3)**sp.Symbol('k'),(sp.Symbol('k'),0,sp.oo)))
q(B,'Complex numbers','What is the modulus of (3 + 4i)/(1 − i)?',[('5/√2',5/sp.sqrt(2)),('5√2',5*sp.sqrt(2)),('5/2',sp.Rational(5,2)),('7/√2',7/sp.sqrt(2))],sp.simplify(sp.Abs((3+4*sp.I)/(1-sp.I))))
q(B,'Permutations and combinations','A committee of 3 is chosen from 5 men and 4 women. In how many ways can this be done if it must include at least one woman?',[('74',74),('84',84),('80',80),('64',64)],sum(comb(4,w)*comb(5,3-w) for w in range(1,4)))
q(B,'Binomial theorem','What is the term independent of x in (x + 1/x)⁶?',[('20',20),('15',15),('6',6),('1',1)],sp.expand((x+1/x)**6).as_coefficients_dict()[1])
q(B,'Limits','lim (x → 0) of sin(3x)/x = ?',[('3',3),('1',1),('1/3',F(1,3)),('0',0)],sp.limit(sp.sin(3*x)/x,x,0))
q(B,'Limits','lim (x → 0) of (1 + 2x)^(1/x) = ?',[('e²',sp.E**2),('e',sp.E),('2e',2*sp.E),('1',1)],sp.limit((1+2*x)**(1/x),x,0))
q(B,'Definite integrals','∫₀^(π/2) sin²x dx = ?',[('π/4',sp.pi/4),('π/2',sp.pi/2),('1/2',sp.Rational(1,2)),('π',sp.pi)],sp.integrate(sp.sin(x)**2,(x,0,sp.pi/2)))
q(B,'Straight lines','What is the perpendicular distance from (1, 2) to the line 3x + 4y − 1 = 0?',[('2',2),('10',10),('11/5',F(11,5)),('12/5',F(12,5))],sp.Abs(3*1+4*2-1)/sp.sqrt(3**2+4**2))
q(B,'Conic sections','What is the eccentricity of the ellipse x²/25 + y²/16 = 1?',[('3/5',F(3,5)),('4/5',F(4,5)),('5/3',F(5,3)),('3/4',F(3,4))],sp.sqrt(1-sp.Rational(16,25)))
A = sp.Matrix([[1,2],[3,4]])
q(B,'Matrices and determinants','If A = [[1, 2], [3, 4]], what is det(adj A)?',[('−2',-2),('4',4),('2',2),('−4',-4)],A.adjugate().det())
q(B,'Probability','Two fair dice are rolled. What is the probability that the sum is 7?',[('1/6',F(1,6)),('7/36',F(7,36)),('1/12',F(1,12)),('5/36',F(5,36))],F(sum(1 for a in range(1,7) for b in range(1,7) if a+b==7),36))
yf = sp.Function('y')
sol = sp.dsolve(sp.Eq(yf(x).diff(x),yf(x)),yf(x),ics={yf(0):2}).rhs
q(B,'Differential equations','The solution of dy/dx = y with y(0) = 2 is:',[('y = 2eˣ',2*sp.exp(x)),('y = eˣ + 1',sp.exp(x)+1),('y = 2e⁻ˣ',2*sp.exp(-x)),('y = e²ˣ',sp.exp(2*x))],sol)
q(B,'Vectors','What is the area of the parallelogram with adjacent sides i + j and j + k?',[('√3',sp.sqrt(3)),('√2',sp.sqrt(2)),('1',1),('3',3)],sp.Matrix([1,1,0]).cross(sp.Matrix([0,1,1])).norm())

# ---------------- Olympiad ----------------
B = 'oly'
q(B,'Number theory','What is the last digit of 7²⁰²⁶?',[('9',9),('7',7),('3',3),('1',1)],pow(7,2026,10))
q(B,'Number theory','What is the remainder when 2¹⁰⁰ is divided by 7?',[('2',2),('1',1),('4',4),('6',6)],pow(2,100,7))
q(B,'Number theory','How many positive divisors does 360 have?',[('24',24),('20',20),('18',18),('12',12)],sum(1 for k in range(1,361) if 360%k==0))
q(B,'Counting','How many three-digit numbers are divisible by 7?',[('128',128),('129',129),('142',142),('127',127)],sum(1 for n in range(100,1000) if n%7==0))
xx = sp.symbols('xx', positive=True)
xv = sp.solve(xx+1/xx-3,xx)[0]
q(B,'Algebra','If x + 1/x = 3, what is x² + 1/x²?',[('7',7),('9',9),('11',11),('5',5)],sp.simplify(xv**2+1/xv**2))
q(B,'Geometry','How many diagonals does a convex decagon (10 sides) have?',[('35',35),('45',45),('40',40),('20',20)],comb(10,2)-10)
q(B,'Combinatorics','In how many ways can 4 people sit around a round table? (Rotations count as the same.)',[('6',6),('24',24),('12',12),('4',4)],len({min(tuple(p[i:]+p[:i]) for i in range(4)) for p in permutations('ABCD')}))
q(B,'Logic','What is the smallest number of people in a group that guarantees at least two were born in the same month?',[('13',13),('12',12),('24',24),('366',366)],12+1)
q(B,'Number theory','What is the HCF of 252 and 198?',[('18',18),('6',6),('36',36),('9',9)],gcd(252,198))
q(B,'Sequences','What is the sum of the first 20 odd numbers?',[('400',400),('420',420),('380',380),('210',210)],sum(2*k+1 for k in range(20)))
q(B,'Number theory','How many zeros are there at the end of 100! (100 factorial)?',[('24',24),('20',20),('25',25),('10',10)],len(str(factorial(100)))-len(str(factorial(100)).rstrip('0')))
q(B,'Algebra','If a + b = 7 and ab = 12, what is a³ + b³?',[('91',91),('343',343),('127',127),('37',37)],[a**3+b**3 for a in range(-20,21) for b in range(-20,21) if a+b==7 and a*b==12][0])
q(B,'Probability','A number is picked at random from 1 to 100. What is the probability that it is a perfect square?',[('1/10',F(1,10)),('1/5',F(1,5)),('1/100',F(1,100)),('9/100',F(9,100))],F(sum(1 for n in range(1,101) if math.isqrt(n)**2==n),100))

BANDS = {
 'c15':  dict(label='Class 1–5',  minutes=15, grades=['1','2','3','4','5'], blurb='Numbers, operations, fractions, time, money, measurement and shapes. It starts easy and gets harder as you go.'),
 'c68':  dict(label='Class 6–8',  minutes=20, grades=['6','7','8'], blurb='Integers, fractions and decimals, ratio and percentages, algebra, exponents, geometry and data.'),
 'c910': dict(label='Class 9–10', minutes=20, grades=['9','10'], blurb='Number systems, polynomials, equations, AP, coordinate geometry, trigonometry, mensuration, statistics and probability.'),
 'c1112':dict(label='Class 11–12',minutes=20, grades=['11','12'], blurb='Sets, functions, trigonometry, complex numbers, P&C, binomial, calculus, matrices, vectors and probability.'),
 'jee':  dict(label='IIT JEE',    minutes=20, grades=['11','12','12 (passed)'], blurb='JEE-style questions on algebra, calculus, coordinate geometry, matrices, vectors and probability.'),
 'oly':  dict(label='Olympiad',   minutes=20, grades=['5','6','7','8','9','10','11','12'], blurb='Olympiad-style number theory, counting, algebra, geometry and logic. Expect to think, not just calculate.'),
}

def same(a, b):
    if isinstance(a, (str, frozenset, tuple)) or isinstance(b, (str, frozenset, tuple)):
        if isinstance(a, tuple) and isinstance(b, tuple):
            return len(a) == len(b) and all(same(p, r) for p, r in zip(a, b))
        if isinstance(a, frozenset) and isinstance(b, frozenset):
            return {sp.nsimplify(v) for v in a} == {sp.nsimplify(v) for v in b}
        return a == b
    if isinstance(a, sp.Set) or isinstance(b, sp.Set):
        return a == b
    try:
        return sp.simplify(sp.sympify(a) - sp.sympify(b)) == 0
    except Exception:
        return False

random.seed(2026)
out = {k: dict(v, questions=[]) for k, v in BANDS.items()}
errors = 0; report = []
for band, topic, text, opts, ans in Q:
    labels = [o[0] for o in opts]
    assert len(set(labels)) == 4, ('duplicate labels', text)
    order = list(range(4)); random.shuffle(order)
    opts2 = [opts[i] for i in order]
    hits = [i for i, (_, v) in enumerate(opts2) if same(v, ans)]
    if len(hits) != 1:
        errors += 1; print('FAIL', band, text, 'computed', ans, 'hits', hits); continue
    out[band]['questions'].append(dict(t=topic, q=text, o=[o[0] for o in opts2], a=hits[0]))
    report.append(f"{band:6} OK  {text[:70]:70} -> {opts2[hits[0]][0]}  (computed {ans})")

for k, v in out.items():
    n = len(v['questions'])
    assert 12 <= n <= 15, (k, n)
print('\n'.join(report))
print(f"\n{len(report)} questions verified, {errors} failures")
for k, v in out.items():
    print(k, v['label'], len(v['questions']), 'questions,', v['minutes'], 'min, answer positions', [qq['a'] for qq in v['questions']])
if errors: sys.exit(1)
js = "/* Generated by setup/build_questions.py. Every answer is computed and checked there. Do not edit by hand. */\nwindow.MW_BANK=" + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ";\n"
open(__file__.rsplit('/setup/', 1)[0] + '/assets/diagnostic-bank.js', 'w').write(js)
print('wrote assets/diagnostic-bank.js', len(js.encode()), 'bytes')
