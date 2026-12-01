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

BANDS = {
 'c15':  dict(label='Class 1–5',  minutes=15, grades=['1','2','3','4','5'], blurb='Numbers, operations, fractions, time, money, measurement and shapes. It starts easy and gets harder as you go.'),
 'c68':  dict(label='Class 6–8',  minutes=20, grades=['6','7','8'], blurb='Integers, fractions and decimals, ratio and percentages, algebra, exponents, geometry and data.'),
 'c910': dict(label='Class 9–10', minutes=20, grades=['9','10'], blurb='Number systems, polynomials, equations, AP, coordinate geometry, trigonometry, mensuration, statistics and probability.'),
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
