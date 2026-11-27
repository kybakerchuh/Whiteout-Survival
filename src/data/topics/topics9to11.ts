import { OstTopic } from '../ostTypes';

export const TOPICS_9_TO_11: OstTopic[] = [
  {
    id: 'systems',
    number: 9,
    title: 'Systems of Equations & Inequalities',
    shortTitle: 'Systems',
    subtitle: 'Intersections, word problems & inequality regions',
    enemyTheme: 'Twin Frost Titans',
    playbookStrategy: [
      'One solution: lines cross at $(x, y)$. No solution: parallel lines (same slope, different $y$-intercept). Infinite solutions: same line.',
      'Systems of Inequalities: Solid line ($\\le, \\ge$) vs. dotted line ($<, >$). Solution is the overlapping shaded region.',
      'Word Problems: Write one equation for total count ($x + y = \\text{total}$) and one for total value ($Ax + By = \\text{money}$).'
    ],
    questions: [
      {
        id: 'sys-1',
        topicId: 'systems',
        prompt: 'Which statement is true about a system of two linear equations that has NO solution?',
        choices: [
          'The graphs of the equations are parallel lines',
          'The graphs of the equations are the same line',
          'The graphs of the equations are perpendicular lines',
          'The graphs intersect at $(0, 0)$'
        ],
        correctIndex: 0,
        hint: 'A solution is an intersection point. Lines that NEVER cross have no solution!',
        explanation: 'Parallel lines never intersect, so the system has no solution.'
      },
      {
        id: 'sys-2',
        topicId: 'systems',
        prompt: 'What is the solution $(x, y)$ to the system: $y = 2x - 1$ and $3x + y = 14$?',
        choices: ['$(2, 3)$', '$(3, 5)$', '$(4, 2)$', '$(5, 9)$'],
        correctIndex: 1,
        hint: 'Substitute $2x - 1$ for $y$ in the second equation: $3x + (2x - 1) = 14$.',
        explanation: '$5x - 1 = 14 \\implies 5x = 15 \\implies x = 3$. Then $y = 2(3) - 1 = 5$, giving $(3, 5)$.'
      },
      {
        id: 'sys-3',
        topicId: 'systems',
        prompt: 'What two numbers have a sum of $217$ and a difference of $85$?',
        choices: ['$141$ and $76$', '$151$ and $66$', '$161$ and $56$', '$132$ and $85$'],
        correctIndex: 1,
        hint: 'Solve $x + y = 217$ and $x - y = 85$ by adding the two equations together: $2x = 302$.',
        explanation: '$2x = 302 \\implies x = 151$, and $y = 217 - 151 = 66$. Check: $151 - 66 = 85$.'
      },
      {
        id: 'sys-4',
        topicId: 'systems',
        prompt: 'Lower-level concert tickets sell for $\\$35$ each and upper-level tickets sell for $\\$25$ each. A theater sells $350$ tickets for $\\$10,250$. How many lower-level tickets were sold?',
        choices: ['$100$', '$150$', '$200$', '$250$'],
        correctIndex: 1,
        hint: 'Solve $L + U = 350$ and $35L + 25U = 10,250$. Back solve by testing $L = 150, U = 200$!',
        explanation: '$150(35) + 200(25) = 5,250 + 5,000 = \\$10,250$, and $150 + 200 = 350$ tickets.'
      },
      {
        id: 'sys-5',
        topicId: 'systems',
        prompt: 'David has $30$ coins totaling $\\$4.80$. All of his coins are dimes ($D$) and quarters ($Q$). Which system of equations models David’s coins?',
        choices: [
          '$D + Q = 30$ and $0.10D + 0.25Q = 4.80$',
          '$D + Q = 4.80$ and $0.10D + 0.25Q = 30$',
          '$D + Q = 30$ and $0.25D + 0.10Q = 4.80$',
          '$D - Q = 30$ and $10D + 25Q = 4.80$'
        ],
        correctIndex: 0,
        hint: 'One equation counts total coins ($30$), and the other adds dollar values ($0.10$ per dime, $0.25$ per quarter).',
        explanation: 'Total coins is $D + Q = 30$, and total money is $0.10D + 0.25Q = 4.80$.'
      },
      {
        id: 'sys-6',
        topicId: 'systems',
        prompt: 'Which ordered pair is a solution to the system of inequalities $y > \\frac{1}{2}x + 1$ and $x + y \\le 6$?',
        choices: ['$(2, 3)$', '$(4, 2)$', '$(0, 1)$', '$(5, 4)$'],
        correctIndex: 0,
        hint: 'Plug $(x, y)$ into BOTH inequalities. Remember $>$ is strictly greater than (points on the boundary line do NOT count)!',
        explanation: 'Testing $(2, 3)$: $3 > \\frac{1}{2}(2) + 1 = 2$ (True) and $2 + 3 = 5 \\le 6$ (True).'
      },
      {
        id: 'sys-7',
        topicId: 'systems',
        prompt: 'Product X costs $\\$3.50$ per unit and Product Y costs $\\$2.50$ per unit. Weekly cost must not exceed $\\$3,000$, and at least $1,000$ total units must be made. Which system represents these constraints?',
        choices: [
          '$3.50x + 2.50y \\le 3,000$ and $x + y \\ge 1,000$',
          '$3.50x + 2.50y \\ge 3,000$ and $x + y \\le 1,000$',
          '$3.50x + 2.50y < 3,000$ and $x + y = 1,000$',
          '$2.50x + 3.50y \\le 3,000$ and $x + y \\ge 1,000$'
        ],
        correctIndex: 0,
        hint: '"Must not exceed" means $\\le$, and "at least" means $\\ge$.',
        explanation: 'Total cost $\\le 3,000$ gives $3.50x + 2.50y \\le 3,000$, and at least $1,000$ units gives $x + y \\ge 1,000$.'
      },
      {
        id: 'sys-8',
        topicId: 'systems',
        prompt: 'Look at the graph of the system of two linear equations. What is the solution to the system?',
        choices: ['$(1, 3)$', '$(2, 3)$', '$(3, 2)$', '$(0, 5)$'],
        correctIndex: 1,
        hint: 'The solution to a graphed system is the point where the two lines cross.',
        explanation: 'The two lines intersect at $(2, 3)$, which satisfies both equations.',
        visual: {
          type: 'coord_graph',
          title: 'System Intersection Graph',
          xMin: -1,
          xMax: 5,
          yMin: -1,
          yMax: 6,
          lines: [
            { m: 1, b: 1 },
            { m: -1, b: 5 }
          ],
          points: [{ x: 2, y: 3, label: '(2,3)' }]
        }
      },
      {
        id: 'sys-9',
        topicId: 'systems',
        prompt: 'What is the solution $(x, y)$ to the system $x + y = 11$ and $x - y = 3$?',
        choices: ['$(7, 4)$', '$(4, 7)$', '$(8, 3)$', '$(6, 5)$'],
        correctIndex: 0,
        hint: 'Add the two equations together to eliminate $y$: $2x = 14$.',
        explanation: '$2x = 14 \\implies x = 7$, and $7 + y = 11 \\implies y = 4$, giving $(7, 4)$.'
      },
      {
        id: 'sys-10',
        topicId: 'systems',
        prompt: 'Two functions are $f(x) = 3x - 4$ and $g(x) = x + 6$. What value of $x$ makes $f(x) = g(x)$ true?',
        choices: ['$x = 1$', '$x = 2$', '$x = 5$', '$x = 10$'],
        correctIndex: 2,
        hint: 'Set $3x - 4 = x + 6$ and solve for $x$.',
        explanation: '$3x - x = 6 + 4 \\implies 2x = 10 \\implies x = 5$.'
      },
      {
        id: 'sys-11',
        topicId: 'systems',
        prompt: 'How many solutions does the system $y = 4x - 3$ and $y = 4x + 5$ have?',
        choices: [
          'No solution',
          'Exactly one solution',
          'Exactly two solutions',
          'Infinitely many solutions'
        ],
        correctIndex: 0,
        hint: 'Compare the slopes and $y$-intercepts of the two lines.',
        explanation: 'Both lines have slope $4$ but different $y$-intercepts ($-3$ and $5$), so they are parallel and never intersect (no solution).'
      },
      {
        id: 'sys-12',
        topicId: 'systems',
        prompt: 'How many solutions does the system $2x + y = 6$ and $4x + 2y = 12$ have?',
        choices: [
          'No solution',
          'Exactly one solution at $(0, 6)$',
          'Infinitely many solutions',
          'Exactly two solutions'
        ],
        correctIndex: 2,
        hint: 'Notice the second equation is just $2$ times the first equation!',
        explanation: 'Both equations describe the exact same line ($y = -2x + 6$), so every point on the line is a solution (infinitely many).'
      },
      {
        id: 'sys-13',
        topicId: 'systems',
        prompt: 'Solve the system: $2x + 3y = 16$ and $2x - y = 8$. What is the value of $y$?',
        choices: ['$y = 2$', '$y = 3$', '$y = 4$', '$y = 5$'],
        correctIndex: 0,
        hint: 'Subtract the second equation from the first: $(2x + 3y) - (2x - y) = 16 - 8$.',
        explanation: '$4y = 8 \\implies y = 2$. (And $2x - 2 = 8 \\implies x = 5$.)'
      },
      {
        id: 'sys-14',
        topicId: 'systems',
        prompt: 'In the system $a + c = 120$ and $10a + 6c = 920$, $a$ is adult tickets and $c$ is child tickets. How many adult tickets $a$ were sold?',
        choices: ['$50$', '$60$', '$70$', '$80$'],
        correctIndex: 0,
        hint: 'Multiply $a + c = 120$ by $6$ to get $6a + 6c = 720$, then subtract from $10a + 6c = 920$.',
        explanation: '$4a = 200 \\implies a = 50$ adult tickets (and $70$ child tickets).'
      },
      {
        id: 'sys-15',
        topicId: 'systems',
        prompt: 'In the system of inequalities $y < 2x + 3$ and $y \\ge -x + 1$, how should the boundary line for $y < 2x + 3$ be drawn?',
        choices: [
          'Solid line, shaded above',
          'Dotted (dashed) line, shaded below',
          'Solid line, shaded below',
          'Dotted (dashed) line, shaded above'
        ],
        correctIndex: 1,
        hint: 'Strict $<$ uses a dotted line and shades below ($y$ is less than the line).',
        explanation: 'Because $<$ does not include equality, the line is dotted and shaded below.'
      },
      {
        id: 'sys-16',
        topicId: 'systems',
        prompt: 'A store sells apples for $\\$3$ each and bananas for $\\$2$ each. You can spend no more than $\\$18$ and must buy at least $5$ fruits total. Which ordered pair $(x, y)$ of apples and bananas is a valid solution?',
        choices: ['$(5, 2)$', '$(3, 3)$', '$(4, 0)$', '$(6, 1)$'],
        correctIndex: 1,
        hint: 'Check BOTH $3x + 2y \\le 18$ and $x + y \\ge 5$.',
        explanation: 'At $(3, 3)$: cost $= 3(3) + 2(3) = 15 \\le 18$ and total fruits $= 3 + 3 = 6 \\ge 5$.'
      },
      {
        id: 'sys-17',
        topicId: 'systems',
        prompt: 'What is the solution $(x, y)$ to $y = -2x + 7$ and $y = \\frac{1}{2}x + 2$?',
        choices: ['$(2, 3)$', '$(3, 1)$', '$(4, -1)$', '$(0, 7)$'],
        correctIndex: 0,
        hint: 'Set $-2x + 7 = \\frac{1}{2}x + 2$ or test the ordered pairs in both equations.',
        explanation: 'Testing $(2, 3)$: $-2(2) + 7 = 3$ and $\\frac{1}{2}(2) + 2 = 3$. Both equations hold!'
      },
      {
        id: 'sys-18',
        topicId: 'systems',
        prompt: 'Look at the graphed system of $y = 2x - 1$ and $y = -x + 5$. What is the solution?',
        choices: ['$(1, 1)$', '$(2, 3)$', '$(3, 2)$', '$(4, 1)$'],
        correctIndex: 1,
        hint: 'Find where both lines meet on the grid.',
        explanation: 'At $x = 2$, $2(2) - 1 = 3$ and $-2 + 5 = 3$, so they cross at $(2, 3)$.',
        visual: {
          type: 'coord_graph',
          title: 'Intersection of Two Lines',
          xMin: -1,
          xMax: 5,
          yMin: -2,
          yMax: 6,
          lines: [
            { m: 2, b: -1 },
            { m: -1, b: 5 }
          ],
          points: [{ x: 2, y: 3, label: '(2,3)' }]
        }
      },
      {
        id: 'sys-19',
        topicId: 'systems',
        prompt: 'Adult tickets cost $\\$12$ and child tickets cost $\\$8$. Total sales were $\\$200$, and $10$ more adult tickets than child tickets were sold. How many child tickets $y$ were sold?',
        choices: ['$4$', '$8$', '$10$', '$14$'],
        correctIndex: 0,
        hint: 'Write $12x + 8y = 200$ and $x = y + 10$. Substitute $y + 10$ for $x$.',
        explanation: '$12(y + 10) + 8y = 200 \\implies 20y + 120 = 200 \\implies 20y = 80 \\implies y = 4$ child tickets ($14$ adult).'
      },
      {
        id: 'sys-20',
        topicId: 'systems',
        prompt: 'Which ordered pair satisfies the system $y \\le 2x + 1$ and $y > -x + 4$?',
        choices: ['$(1, 3)$', '$(2, 5)$', '$(3, 4)$', '$(0, 1)$'],
        correctIndex: 2,
        hint: 'Test each point in BOTH inequalities; note $(1, 3)$ fails $3 > 3$ because $>$ is strict!',
        explanation: 'At $(3, 4)$: $4 \\le 2(3) + 1 = 7$ (True) and $4 > -3 + 4 = 1$ (True).'
      },
      {
        id: 'sys-21',
        topicId: 'systems',
        prompt: 'Solve for $x$ in the system: $3x + 2y = 19$ and $5x - 2y = 21$.',
        choices: ['$x = 4$', '$x = 5$', '$x = 6$', '$x = 8$'],
        correctIndex: 1,
        hint: 'Notice $+2y$ and $-2y$ cancel immediately when you add the two equations!',
        explanation: 'Adding gives $8x = 40 \\implies x = 5$.'
      },
      {
        id: 'sys-22',
        topicId: 'systems',
        prompt: 'Using David’s coin system $D + Q = 30$ and $0.10D + 0.25Q = 4.80$, how many quarters $Q$ does David have?',
        choices: ['$10$', '$12$', '$15$', '$18$'],
        correctIndex: 1,
        hint: 'Substitute $D = 30 - Q$ into $10D + 25Q = 480$ (working in cents!).',
        explanation: '$10(30 - Q) + 25Q = 480 \\implies 300 + 15Q = 480 \\implies 15Q = 180 \\implies Q = 12$ quarters.'
      },
      {
        id: 'sys-23',
        topicId: 'systems',
        prompt: 'What is the $x$-coordinate of the solution to $y = 3x + 1$ and $y = 5x - 4$?',
        choices: ['$\\frac{3}{2}$', '$\\frac{5}{2}$', '$3$', '$5$'],
        correctIndex: 1,
        hint: 'Set $3x + 1 = 5x - 4$ and solve for $x$.',
        explanation: '$5 = 2x \\implies x = \\frac{5}{2}$.'
      },
      {
        id: 'sys-24',
        topicId: 'systems',
        prompt: 'Two gym plans are compared: Plan A costs $25x + 50$ and Plan B costs $35x + 10$, where $x$ is months. After how many months do both plans cost the exact same amount?',
        choices: ['$2$ months', '$4$ months', '$5$ months', '$6$ months'],
        correctIndex: 1,
        hint: 'Set $25x + 50 = 35x + 10$ and solve for $x$.',
        explanation: '$40 = 10x \\implies x = 4$ months (both cost $\\$150$).'
      },
      {
        id: 'sys-25',
        topicId: 'systems',
        prompt: 'Look at the shaded inequality graph of $y \\le x + 2$. Which point is in the solution set?',
        choices: ['$(0, 4)$', '$(1, 4)$', '$(2, 3)$', '$(-1, 3)$'],
        correctIndex: 2,
        hint: 'Any point in the shaded region (below or on the line $y = x + 2$) makes $y \\le x + 2$ true.',
        explanation: 'At $(2, 3)$, $3 \\le 2 + 2 = 4$ is true, and $(2, 3)$ lies inside the shaded half-plane.',
        visual: {
          type: 'coord_graph',
          title: 'Shaded Half-Plane y <= x + 2',
          xMin: -2,
          xMax: 5,
          yMin: -1,
          yMax: 6,
          lines: [{ m: 1, b: 2 }],
          shadedHalfPlane: { m: 1, b: 2, dir: 'below' },
          points: [{ x: 2, y: 3, label: '(2,3)' }]
        }
      },
      {
        id: 'sys-26',
        topicId: 'systems',
        prompt: 'A perimeter of a rectangle is $36$ cm ($2L + 2W = 36$), and its length is $4$ cm more than its width ($L = W + 4$). What is the width $W$?',
        choices: ['$5$ cm', '$7$ cm', '$9$ cm', '$11$ cm'],
        correctIndex: 1,
        hint: 'Divide $2L + 2W = 36$ by $2$ to get $L + W = 18$, then substitute $L = W + 4$.',
        explanation: '$(W + 4) + W = 18 \\implies 2W = 14 \\implies W = 7$ cm.'
      },
      {
        id: 'sys-27',
        topicId: 'systems',
        prompt: 'Which system of equations has NO solution?',
        choices: [
          '$y = 2x + 1$ and $y = -2x + 1$',
          '$y = \\frac{1}{2}x - 3$ and $2y = x + 4$',
          '$y = 3x - 2$ and $2y = 6x - 4$',
          '$x + y = 5$ and $x - y = 5$'
        ],
        correctIndex: 1,
        hint: 'Rewrite $2y = x + 4$ in slope-intercept form and compare slopes and $y$-intercepts.',
        explanation: '$2y = x + 4$ becomes $y = \\frac{1}{2}x + 2$, which has the same slope $\\frac{1}{2}$ as $y = \\frac{1}{2}x - 3$ but a different $y$-intercept.'
      },
      {
        id: 'sys-28',
        topicId: 'systems',
        prompt: 'Solve the system: $4x + y = 11$ and $2x + 3y = 13$. What is $(x, y)$?',
        choices: ['$(2, 3)$', '$(3, -1)$', '$(1, 7)$', '$(2.5, 1)$'],
        correctIndex: 0,
        hint: 'From the first equation, $y = 11 - 4x$. Substitute into $2x + 3y = 13$, or test the choices.',
        explanation: 'Testing $(2, 3)$: $4(2) + 3 = 11$ and $2(2) + 3(3) = 13$. Both equations hold!'
      },
      {
        id: 'sys-29',
        topicId: 'systems',
        prompt: 'A baker needs at least $20$ total loaves ($b + w \\ge 20$) and has at most $12$ bags of rye flour ($w \\le 12$). Which pair $(b, w)$ meets both requirements?',
        choices: ['$(6, 12)$', '$(9, 13)$', '$(10, 11)$', '$(7, 10)$'],
        correctIndex: 2,
        hint: 'Check that $b + w \\ge 20$ AND $w \\le 12$.',
        explanation: 'For $(10, 11)$: $10 + 11 = 21 \\ge 20$ and $11 \\le 12$.'
      },
      {
        id: 'sys-30',
        topicId: 'systems',
        prompt: 'Two numbers have a sum of $94$ and a difference of $28$. What is the smaller number?',
        choices: ['$28$', '$33$', '$61$', '$66$'],
        correctIndex: 1,
        hint: 'Solve $x + y = 94$ and $x - y = 28$. Subtract the second from the first to find $2y = 66$.',
        explanation: '$2y = 94 - 28 = 66 \\implies y = 33$ (and $x = 61$).'
      }
    ]
  },
  {
    id: 'simplifying_expressions',
    number: 10,
    title: 'Simplifying Expressions',
    shortTitle: 'Expressions',
    subtitle: 'Distributive property, fractions & combining like terms',
    enemyTheme: 'Cryo Shard Bears',
    playbookStrategy: [
      'Step 1: Distribute to EVERY term inside parentheses — watch negative signs closely!',
      'Step 2: Combine like terms (identical variable AND identical exponent).',
      'Fractions: Multiply coefficients cleanly; never combine $x^{2}$ terms with $x$ terms.'
    ],
    questions: [
      {
        id: 'expr-1',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify the expression completely: $4(2x - 5) - 3(x - 4)$',
        choices: ['$5x - 8$', '$5x - 32$', '$11x - 8$', '$5x - 9$'],
        correctIndex: 0,
        hint: 'Distribute $-3$ to BOTH $x$ and $-4$: $(-3)(-4) = +12$.',
        explanation: '$8x - 20 - 3x + 12 = (8x - 3x) + (-20 + 12) = 5x - 8$.'
      },
      {
        id: 'expr-2',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify the expression: $\\frac{2}{3}(9x - 6) + \\frac{1}{2}(4x + 10)$',
        choices: ['$8x + 1$', '$8x + 9$', '$8x - 1$', '$6x + 5$'],
        correctIndex: 0,
        hint: 'Distribute $\\frac{2}{3}$ to $9x$ and $-6$ first, then distribute $\\frac{1}{2}$ to $4x$ and $10$.',
        explanation: '$\\frac{2}{3}(9x - 6) = 6x - 4$ and $\\frac{1}{2}(4x + 10) = 2x + 5$. Adding gives $8x + 1$.'
      },
      {
        id: 'expr-3',
        topicId: 'simplifying_expressions',
        prompt: 'Write an equivalent expression with the fewest terms: $5x^{2} - 3(x^{2} - 4x) + 2x - 7$',
        choices: [
          '$2x^{2} - 10x - 7$',
          '$2x^{2} + 14x - 7$',
          '$8x^{2} + 14x - 7$',
          '$2x^{2} - 2x - 7$'
        ],
        correctIndex: 1,
        hint: 'Watch the negative: $-3(x^{2} - 4x) = -3x^{2} + 12x$. Combine $x^{2}$ terms separately from $x$ terms.',
        explanation: '$5x^{2} - 3x^{2} + 12x + 2x - 7 = 2x^{2} + 14x - 7$.'
      },
      {
        id: 'expr-4',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $\\frac{3}{4}x - \\frac{1}{2}(x - 8)$',
        choices: [
          '$\\frac{1}{4}x + 4$',
          '$\\frac{1}{4}x - 4$',
          '$\\frac{5}{4}x + 4$',
          '$\\frac{1}{2}x - 8$'
        ],
        correctIndex: 0,
        hint: 'Distribute $-\\frac{1}{2}$ to $-8$: $\\left(-\\frac{1}{2}\\right)(-8) = +4$. Rewrite $\\frac{1}{2}x$ as $\\frac{2}{4}x$.',
        explanation: '$\\frac{3}{4}x - \\frac{2}{4}x + 4 = \\frac{1}{4}x + 4$.'
      },
      {
        id: 'expr-5',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify the monomial product: $(3x^{2}y^{3})(4x^{3}y)$',
        choices: [
          '$7x^{5}y^{4}$',
          '$12x^{6}y^{3}$',
          '$12x^{5}y^{4}$',
          '$12x^{5}y^{3}$'
        ],
        correctIndex: 2,
        hint: 'Multiply coefficients ($3 \\cdot 4$), and ADD exponents on matching bases ($y = y^{1}$).',
        explanation: '$(3 \\cdot 4)(x^{2+3})(y^{3+1}) = 12x^{5}y^{4}$.'
      },
      {
        id: 'expr-6',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $-2(3x^{2} - 5x + 1) + (4x^{2} - 7x)$',
        choices: [
          '$-2x^{2} + 3x - 2$',
          '$-2x^{2} - 17x - 2$',
          '$10x^{2} + 3x - 2$',
          '$-2x^{2} + 3x + 1$'
        ],
        correctIndex: 0,
        hint: 'Multiply every term in the first parentheses by $-2$: $-6x^{2} + 10x - 2$.',
        explanation: '$(-6x^{2} + 4x^{2}) + (10x - 7x) - 2 = -2x^{2} + 3x - 2$.'
      },
      {
        id: 'expr-7',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $7x - 2(3x + 5) + 12$',
        choices: ['$x + 2$', '$x + 7$', '$13x + 2$', '$x - 22$'],
        correctIndex: 0,
        hint: 'Distribute $-2$ to both $3x$ and $+5$ before combining.',
        explanation: '$7x - 6x - 10 + 12 = x + 2$.'
      },
      {
        id: 'expr-8',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $-(4x - 9) + 6x - 3$',
        choices: ['$2x - 12$', '$2x + 6$', '$10x + 6$', '$2x - 6$'],
        correctIndex: 1,
        hint: 'Think of $-(4x - 9)$ as $-1(4x - 9) = -4x + 9$.',
        explanation: '$-4x + 9 + 6x - 3 = 2x + 6$.'
      },
      {
        id: 'expr-9',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $\\frac{3}{5}(10x - 15) + 4x$',
        choices: ['$10x - 9$', '$10x - 15$', '$6x - 9$', '$2x - 9$'],
        correctIndex: 0,
        hint: 'Multiply $\\frac{3}{5} \\cdot 10x = 6x$ and $\\frac{3}{5} \\cdot (-15) = -9$.',
        explanation: '$6x - 9 + 4x = 10x - 9$.'
      },
      {
        id: 'expr-10',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $(6a + 4b) - (2a - 5b)$',
        choices: ['$4a - b$', '$4a + 9b$', '$8a + 9b$', '$4a - 9b$'],
        correctIndex: 1,
        hint: 'Distribute the minus sign to both terms inside $(2a - 5b)$: $-2a + 5b$.',
        explanation: '$6a + 4b - 2a + 5b = 4a + 9b$.'
      },
      {
        id: 'expr-11',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify the power expression: $(2x^{3}y^{2})^{3}$',
        choices: ['$6x^{9}y^{6}$', '$8x^{6}y^{5}$', '$8x^{9}y^{6}$', '$2x^{9}y^{6}$'],
        correctIndex: 2,
        hint: 'Raise the coefficient $2$ to the $3$rd power ($2^{3} = 8$) and MULTIPLY the exponents.',
        explanation: '$2^{3} \\cdot (x^{3})^{3} \\cdot (y^{2})^{3} = 8x^{9}y^{6}$.'
      },
      {
        id: 'expr-12',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify the fraction expression: $\\frac{18x^{5}y^{4}}{6x^{2}y}$ (for $x \\ne 0, y \\ne 0$).',
        choices: ['$3x^{3}y^{3}$', '$3x^{3}y^{4}$', '$12x^{3}y^{3}$', '$3x^{7}y^{5}$'],
        correctIndex: 0,
        hint: 'Divide the coefficients ($18 \\div 6$) and SUBTRACT exponents on like bases.',
        explanation: '$\\frac{18}{6} x^{5-2} y^{4-1} = 3x^{3}y^{3}$.'
      },
      {
        id: 'expr-13',
        topicId: 'simplifying_expressions',
        prompt: 'Which expression is equivalent to $\\frac{1}{3}(12x + 9) - \\frac{1}{4}(8x - 16)$?',
        choices: ['$2x - 1$', '$2x + 7$', '$6x + 7$', '$2x - 7$'],
        correctIndex: 1,
        hint: 'Watch the negative: $-\\frac{1}{4}(-16) = +4$.',
        explanation: '$(4x + 3) + (-2x + 4) = 2x + 7$.'
      },
      {
        id: 'expr-14',
        topicId: 'simplifying_expressions',
        prompt: 'A rectangle has length $(3x + 4)$ and width $(2x - 1)$. Write a simplified expression for its perimeter.',
        choices: ['$5x + 3$', '$10x + 6$', '$10x + 3$', '$6x^{2} + 5x - 4$'],
        correctIndex: 1,
        hint: 'Perimeter $= 2(\\text{length}) + 2(\\text{width}) = 2(3x + 4) + 2(2x - 1)$.',
        explanation: '$6x + 8 + 4x - 2 = 10x + 6$.'
      },
      {
        id: 'expr-15',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $5(x^{2} + 2x - 3) - 4(x^{2} - x + 2)$',
        choices: [
          '$x^{2} + 6x - 7$',
          '$x^{2} + 14x - 23$',
          '$x^{2} + 14x - 7$',
          '$9x^{2} + 6x - 23$'
        ],
        correctIndex: 1,
        hint: 'Distribute $-4$ carefully: $-4(-x) = +4x$ and $-4(+2) = -8$.',
        explanation: '$(5x^{2} + 10x - 15) + (-4x^{2} + 4x - 8) = x^{2} + 14x - 23$.'
      },
      {
        id: 'expr-16',
        topicId: 'simplifying_expressions',
        prompt: 'Combine like terms: $\\frac{5}{6}x + \\frac{1}{3}x - 4 + \\frac{1}{2}$',
        choices: [
          '$\\frac{7}{6}x - \\frac{7}{2}$',
          '$\\frac{6}{9}x - \\frac{7}{2}$',
          '$\\frac{7}{6}x - \\frac{9}{2}$',
          '$\\frac{3}{2}x - 3$'
        ],
        correctIndex: 0,
        hint: 'Use common denominator $6$ for the $x$-terms ($\\frac{5}{6} + \\frac{2}{6}$) and $2$ for the constants ($-\\frac{8}{2} + \\frac{1}{2}$).',
        explanation: '$\\frac{5+2}{6}x + \\left(-\\frac{8}{2} + \\frac{1}{2}\\right) = \\frac{7}{6}x - \\frac{7}{2}$.'
      },
      {
        id: 'expr-17',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $(-4x^{3}y)(5x^{2}y^{4})$',
        choices: ['$-20x^{6}y^{4}$', '$-20x^{5}y^{5}$', '$x^{5}y^{5}$', '$-20x^{5}y^{4}$'],
        correctIndex: 1,
        hint: 'Multiply $-4 \\cdot 5$ and add exponents on $x$ and $y$ ($y = y^{1}$).',
        explanation: '$(-4 \\cdot 5)x^{3+2}y^{1+4} = -20x^{5}y^{5}$.'
      },
      {
        id: 'expr-18',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $3x(2x - 5) + 7x$',
        choices: ['$6x^{2} - 8x$', '$6x^{2} + 2x$', '$5x^{2} - 8x$', '$6x - 8$'],
        correctIndex: 0,
        hint: 'Multiply $3x$ by $2x$ ($6x^{2}$) and $3x$ by $-5$ ($-15x$), then add $+7x$.',
        explanation: '$6x^{2} - 15x + 7x = 6x^{2} - 8x$.'
      },
      {
        id: 'expr-19',
        topicId: 'simplifying_expressions',
        prompt: 'Evaluate $3(2x - 4) + 5y$ when $x = 5$ and $y = -2$.',
        choices: ['$8$', '$18$', '$28$', '$-2$'],
        correctIndex: 0,
        hint: 'Plug in $x = 5$ and $y = -2$ and follow order of operations.',
        explanation: '$3(10 - 4) + 5(-2) = 3(6) - 10 = 18 - 10 = 8$.'
      },
      {
        id: 'expr-20',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $\\frac{10x - 15}{5} + 2x$',
        choices: ['$4x - 3$', '$4x - 15$', '$12x - 3$', '$2x - 3$'],
        correctIndex: 0,
        hint: 'Divide BOTH terms in the numerator by $5$: $\\frac{10x}{5} - \\frac{15}{5}$.',
        explanation: '$(2x - 3) + 2x = 4x - 3$.'
      },
      {
        id: 'expr-21',
        topicId: 'simplifying_expressions',
        prompt: 'Which expression equals $8x + 12y - 4$ after factoring out $4$?',
        choices: [
          '$4(2x + 3y - 1)$',
          '$4(2x + 3y - 4)$',
          '$4(4x + 8y - 1)$',
          '$4(2x + 12y - 1)$'
        ],
        correctIndex: 0,
        hint: 'Divide each term by $4$ and keep the $-1$ at the end.',
        explanation: '$4(2x + 3y - 1) = 8x + 12y - 4$.'
      },
      {
        id: 'expr-22',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $9 - 3(2 - 4x) + x$',
        choices: ['$3 + 13x$', '$3 - 11x$', '$12 - 11x$', '$15 + 13x$'],
        correctIndex: 0,
        hint: 'Do NOT subtract $9 - 3$ first! Distribute $-3$ to $(2 - 4x)$ first.',
        explanation: '$9 - 6 + 12x + x = 3 + 13x$.'
      },
      {
        id: 'expr-23',
        topicId: 'simplifying_expressions',
        prompt: 'A triangle has side lengths $(2x + 3)$, $(4x - 1)$, and $(x + 5)$. What is its simplified perimeter?',
        choices: ['$7x + 7$', '$7x + 9$', '$6x + 7$', '$7x - 7$'],
        correctIndex: 0,
        hint: 'Add all three side expressions together by combining $x$-terms and constants.',
        explanation: '$(2x + 4x + x) + (3 - 1 + 5) = 7x + 7$.'
      },
      {
        id: 'expr-24',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $2(5x - 3y) - 3(2x - 4y)$',
        choices: ['$4x + 6y$', '$4x - 18y$', '$16x + 6y$', '$4x - 6y$'],
        correctIndex: 0,
        hint: 'Watch $(-3)(-4y) = +12y$.',
        explanation: '$10x - 6y - 6x + 12y = 4x + 6y$.'
      },
      {
        id: 'expr-25',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $-\\frac{2}{5}(15x - 20) + 6x$',
        choices: ['$8$', '$-8$', '$12x + 8$', '$12x - 8$'],
        correctIndex: 0,
        hint: 'Compute $-\\frac{2}{5}(15x) = -6x$ and $-\\frac{2}{5}(-20) = +8$.',
        explanation: '$-6x + 8 + 6x = 8$.'
      },
      {
        id: 'expr-26',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $(x^{4})^{2} \\cdot x^{3}$',
        choices: ['$x^{9}$', '$x^{11}$', '$x^{24}$', '$2x^{11}$'],
        correctIndex: 1,
        hint: 'First multiply exponents in $(x^{4})^{2} = x^{8}$, then add $3$ when multiplying by $x^{3}$.',
        explanation: '$x^{4 \\cdot 2} \\cdot x^{3} = x^{8} \\cdot x^{3} = x^{11}$.'
      },
      {
        id: 'expr-27',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $4x^{2}y + 3xy^{2} - 2x^{2}y + 5xy^{2}$',
        choices: [
          '$2x^{2}y + 8xy^{2}$',
          '$10x^{3}y^{3}$',
          '$6x^{2}y + 8xy^{2}$',
          '$2x^{2}y + 2xy^{2}$'
        ],
        correctIndex: 0,
        hint: 'Only combine terms with the exact same powers on $x$ and $y$ ($x^{2}y$ with $x^{2}y$, and $xy^{2}$ with $xy^{2}$).',
        explanation: '$(4 - 2)x^{2}y + (3 + 5)xy^{2} = 2x^{2}y + 8xy^{2}$.'
      },
      {
        id: 'expr-28',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $\\frac{24a^{4}b^{6}}{8a^{4}b^{2}}$ (for $a \\ne 0, b \\ne 0$).',
        choices: ['$3ab^{4}$', '$3b^{4}$', '$3b^{3}$', '$16b^{4}$'],
        correctIndex: 1,
        hint: '$\\frac{a^{4}}{a^{4}} = 1$, and $b^{6-2} = b^{4}$.',
        explanation: '$\\frac{24}{8} \\cdot a^{4-4} \\cdot b^{6-2} = 3 \\cdot 1 \\cdot b^{4} = 3b^{4}$.'
      },
      {
        id: 'expr-29',
        topicId: 'simplifying_expressions',
        prompt: 'What is the simplified result of subtracting $(3x - 7)$ from $(8x + 2)$?',
        choices: ['$5x - 5$', '$5x + 9$', '$-5x - 9$', '$11x - 5$'],
        correctIndex: 1,
        hint: '"Subtract $A$ from $B$" means $B - A$: compute $(8x + 2) - (3x - 7)$.',
        explanation: '$8x + 2 - 3x + 7 = 5x + 9$.'
      },
      {
        id: 'expr-30',
        topicId: 'simplifying_expressions',
        prompt: 'Simplify: $0.5(8x - 6) + 1.5(2x + 4)$',
        choices: ['$7x + 3$', '$7x + 9$', '$7x - 3$', '$5x + 3$'],
        correctIndex: 0,
        hint: 'Multiply $0.5$ into the first group and $1.5$ into the second group, then combine.',
        explanation: '$(4x - 3) + (3x + 6) = 7x + 3$.'
      }
    ]
  },
  {
    id: 'equations_inequalities',
    number: 11,
    title: 'Solving Equations & Inequalities',
    shortTitle: 'Eq. & Ineq.',
    subtitle: 'Multi-step equations, error analysis & linear inequalities',
    enemyTheme: 'Elder Frost Mammoths & Alpha Bears',
    playbookStrategy: [
      'Equations: Distribute, combine like terms on each side, move variables left and constants right, then divide.',
      'Inequalities: Solve just like equations, EXCEPT flip the inequality sign ($<, >, \\le, \\ge$) whenever you multiply or divide by a NEGATIVE number!',
      'Error Analysis: Check each step line-by-line for missed distribution, sign flips, or wrong inverse operations.'
    ],
    questions: [
      {
        id: 'eq-1',
        topicId: 'equations_inequalities',
        prompt: 'What is the solution to the equation $\\frac{3}{4}x - 5 = \\frac{1}{2}x + 3$?',
        choices: ['$x = 8$', '$x = 16$', '$x = 32$', '$x = -8$'],
        correctIndex: 2,
        hint: 'Subtract $\\frac{1}{2}x$ from both sides ($\\frac{3}{4}x - \\frac{2}{4}x = \\frac{1}{4}x$) and add $5$ to both sides.',
        explanation: '$\\frac{1}{4}x = 8 \\implies x = 8 \\cdot 4 = 32$.'
      },
      {
        id: 'eq-2',
        topicId: 'equations_inequalities',
        prompt: 'Solve for $x$: $3(2x - 4) = 4x + 10$',
        choices: ['$x = 1$', '$x = 7$', '$x = 11$', '$x = -1$'],
        correctIndex: 2,
        hint: 'Distribute $3$ on the left side first: $6x - 12 = 4x + 10$.',
        explanation: '$6x - 12 = 4x + 10 \\implies 2x = 22 \\implies x = 11$.'
      },
      {
        id: 'eq-3',
        topicId: 'equations_inequalities',
        prompt: 'Tia solves $4(x - 3) + 2 = 2x + 6$ as shown: Line 1: $4x - 3 + 2 = 2x + 6$, Line 2: $4x - 1 = 2x + 6$, Line 3: $2x = 7$. Which describes Tia’s first error and the correct solution?',
        choices: [
          'Error in Line 1 (did not multiply $4$ by $-3$); correct solution is $x = 8$',
          'Error in Line 2 (combined $-3 + 2$ incorrectly); correct solution is $x = 5$',
          'Error in Line 3 (subtracted $2x$ incorrectly); correct solution is $x = \\frac{7}{6}$',
          'Error in Line 1; correct solution is $x = 4$'
        ],
        correctIndex: 0,
        hint: 'Look closely at Line 1: $4(x - 3)$ should be $4x - 12$, NOT $4x - 3$!',
        explanation: 'Correcting Line 1 gives $4x - 12 + 2 = 2x + 6 \\implies 4x - 10 = 2x + 6 \\implies 2x = 16 \\implies x = 8$.'
      },
      {
        id: 'eq-4',
        topicId: 'equations_inequalities',
        prompt: 'Fred solves $\\frac{x + 5}{3} = 7$ as shown: Step 1: $x + 5 = 21$, Step 2: $x = 26$. Where is Fred’s error and what is the true solution?',
        choices: [
          'Error in Step 1; true solution $x = 2$',
          'Error in Step 2 (added $5$ instead of subtracting $5$); true solution $x = 16$',
          'Error in Step 1 (multiplied instead of dividing); true solution $x = \\frac{7}{3}$',
          'Fred made no error; $x = 26$'
        ],
        correctIndex: 1,
        hint: 'In Step 2, how do you undo $+ 5$ on $x + 5 = 21$?',
        explanation: 'Subtracting $5$ from $21$ gives $x = 21 - 5 = 16$.'
      },
      {
        id: 'eq-5',
        topicId: 'equations_inequalities',
        prompt: 'Solve the inequality: $-4x + 7 \\le 23$',
        choices: ['$x \\le -4$', '$x \\ge -4$', '$x \\le 4$', '$x \\ge -\\frac{15}{2}$'],
        correctIndex: 1,
        hint: 'Subtract $7$ to get $-4x \\le 16$. Remember to FLIP the sign when dividing by $-4$!',
        explanation: 'Dividing $-4x \\le 16$ by $-4$ flips $\\le$ to $\\ge$, giving $x \\ge -4$.'
      },
      {
        id: 'eq-6',
        topicId: 'equations_inequalities',
        prompt: 'What is the solution set to $-\\frac{2}{5}x + 3 > 7$?',
        choices: ['$x > -10$', '$x < -10$', '$x < 10$', '$x > -\\frac{8}{5}$'],
        correctIndex: 1,
        hint: 'Subtract $3$ ($-\\frac{2}{5}x > 4$), then multiply by $-\\frac{5}{2}$ and FLIP the inequality sign!',
        explanation: '$x < 4 \\cdot \\left(-\\frac{5}{2}\\right) = -10$, so $x < -10$.'
      },
      {
        id: 'eq-7',
        topicId: 'equations_inequalities',
        prompt: 'Solve the equation: $\\frac{5x - 2}{4} = \\frac{3x + 6}{2}$',
        choices: ['$x = -14$', '$x = 14$', '$x = 10$', '$x = -\\frac{10}{7}$'],
        correctIndex: 0,
        hint: 'Multiply both sides by $4$ (the common denominator) to clear fractions: $5x - 2 = 2(3x + 6)$.',
        explanation: '$5x - 2 = 6x + 12 \\implies -2 - 12 = 6x - 5x \\implies x = -14$.'
      },
      {
        id: 'eq-8',
        topicId: 'equations_inequalities',
        prompt: 'Solve for $x$: $5x - 7 = 2x + 14$',
        choices: ['$x = 3$', '$x = 7$', '$x = \\frac{7}{3}$', '$x = 21$'],
        correctIndex: 1,
        hint: 'Subtract $2x$ from both sides and add $7$ to both sides.',
        explanation: '$3x = 21 \\implies x = 7$.'
      },
      {
        id: 'eq-9',
        topicId: 'equations_inequalities',
        prompt: 'What is the solution to $2(x + 5) - 3 = 3(x - 1)$?',
        choices: ['$x = 4$', '$x = 6$', '$x = 10$', '$x = -10$'],
        correctIndex: 2,
        hint: 'Distribute on both sides first: $2x + 10 - 3 = 3x - 3$.',
        explanation: '$2x + 7 = 3x - 3 \\implies 10 = x$.'
      },
      {
        id: 'eq-10',
        topicId: 'equations_inequalities',
        prompt: 'Solve for $x$: $\\frac{2}{3}x + 4 = 12$',
        choices: ['$x = 6$', '$x = 12$', '$x = 18$', '$x = 24$'],
        correctIndex: 1,
        hint: 'Subtract $4$ first ($\\frac{2}{3}x = 8$), then multiply both sides by $\\frac{3}{2}$.',
        explanation: '$x = 8 \\cdot \\frac{3}{2} = 12$.'
      },
      {
        id: 'eq-11',
        topicId: 'equations_inequalities',
        prompt: 'Eleanor solves $5 - 2(x + 3) = 9$ as shown: Line 1: $5 - 2x + 6 = 9$, Line 2: $11 - 2x = 9$, Line 3: $-2x = -2$, Line 4: $x = 1$. Which describes her first error and the true solution?',
        choices: [
          'Error in Line 1 (wrote $+6$ instead of $-6$); true solution $x = -5$',
          'Error in Line 2 ($5 + 6$ is not $11$); true solution $x = 5$',
          'Error in Line 3; true solution $x = -1$',
          'Eleanor made no error; $x = 1$'
        ],
        correctIndex: 0,
        hint: 'Check Line 1: $-2(x + 3)$ distributes $-2$ to $+3$, giving $-6$, not $+6$.',
        explanation: 'Correcting Line 1: $5 - 2x - 6 = 9 \\implies -1 - 2x = 9 \\implies -2x = 10 \\implies x = -5$.'
      },
      {
        id: 'eq-12',
        topicId: 'equations_inequalities',
        prompt: 'Solve the inequality: $3x - 8 > 13$',
        choices: ['$x > 7$', '$x < 7$', '$x > \\frac{5}{3}$', '$x \\ge 7$'],
        correctIndex: 0,
        hint: 'Add $8$ to both sides, then divide by positive $3$ (sign does NOT flip).',
        explanation: '$3x > 21 \\implies x > 7$.'
      },
      {
        id: 'eq-13',
        topicId: 'equations_inequalities',
        prompt: 'What is the solution to $-5(x - 2) \\ge 35$?',
        choices: ['$x \\ge -5$', '$x \\le -5$', '$x \\le 5$', '$x \\ge -9$'],
        correctIndex: 1,
        hint: 'Divide both sides by $-5$ (FLIP $\\ge$ to $\\le$!) to get $x - 2 \\le -7$, then add $2$.',
        explanation: '$x - 2 \\le -7 \\implies x \\le -5$.'
      },
      {
        id: 'eq-14',
        topicId: 'equations_inequalities',
        prompt: 'Solve for $x$: $\\frac{x}{4} + \\frac{x}{2} = 9$',
        choices: ['$x = 6$', '$x = 12$', '$x = 18$', '$x = 36$'],
        correctIndex: 1,
        hint: 'Multiply every term by $4$: $x + 2x = 36$.',
        explanation: '$3x = 36 \\implies x = 12$.'
      },
      {
        id: 'eq-15',
        topicId: 'equations_inequalities',
        prompt: 'What is the solution to $6 - (2x - 4) = 18$?',
        choices: ['$x = -4$', '$x = 4$', '$x = -8$', '$x = 8$'],
        correctIndex: 0,
        hint: 'Distribute the negative: $6 - 2x + 4 = 18$.',
        explanation: '$10 - 2x = 18 \\implies -2x = 8 \\implies x = -4$.'
      },
      {
        id: 'eq-16',
        topicId: 'equations_inequalities',
        prompt: 'Solve for $x$: $4x - 9 = 7x + 3$',
        choices: ['$x = -4$', '$x = 4$', '$x = -2$', '$x = \\frac{12}{11}$'],
        correctIndex: 0,
        hint: 'Subtract $4x$ from both sides ($-9 = 3x + 3$), then subtract $3$.',
        explanation: '$-12 = 3x \\implies x = -4$.'
      },
      {
        id: 'eq-17',
        topicId: 'equations_inequalities',
        prompt: 'Which value of $x$ is a solution to the inequality $2 - 3x < -10$?',
        choices: ['$x = 2$', '$x = 3$', '$x = 4$', '$x = 5$'],
        correctIndex: 3,
        hint: 'Solve $-3x < -12 \\implies x > 4$, so $x$ must be strictly greater than $4$.',
        explanation: 'Since $x > 4$, $x = 5$ is a solution (at $x = 4$, $2 - 12 = -10$, which is not $< -10$).'
      },
      {
        id: 'eq-18',
        topicId: 'equations_inequalities',
        prompt: 'Solve the equation for $x$: $0.4x + 1.8 = 5.0$',
        choices: ['$x = 6$', '$x = 8$', '$x = 12$', '$x = 17$'],
        correctIndex: 1,
        hint: 'Subtract $1.8$ to get $0.4x = 3.2$, then divide by $0.4$.',
        explanation: '$x = \\frac{3.2}{0.4} = \\frac{32}{4} = 8$.'
      },
      {
        id: 'eq-19',
        topicId: 'equations_inequalities',
        prompt: 'Solve the literal equation for $w$: $P = 2l + 2w$',
        choices: [
          '$w = P - 2l$',
          '$w = \\frac{P - 2l}{2}$',
          '$w = \\frac{P}{2} - 2l$',
          '$w = \\frac{P + 2l}{2}$'
        ],
        correctIndex: 1,
        hint: 'Subtract $2l$ from both sides ($P - 2l = 2w$), then divide both sides by $2$.',
        explanation: 'Isolating $w$ gives $w = \\frac{P - 2l}{2}$.'
      },
      {
        id: 'eq-20',
        topicId: 'equations_inequalities',
        prompt: 'Sam has $\\$25$ and wants to buy notebooks costing $\\$3.50$ each plus a $\\$4$ pen. Which inequality models the maximum number of notebooks $n$ Sam can buy?',
        choices: [
          '$3.50n + 4 \\le 25$',
          '$3.50n + 4 \\ge 25$',
          '$4n + 3.50 \\le 25$',
          '$3.50n - 4 \\le 25$'
        ],
        correctIndex: 0,
        hint: 'Total spending ($3.50n + 4$) cannot exceed $\\$25$, so use $\\le$.',
        explanation: '$3.50n + 4 \\le 25$ ensures Sam spends at most $\\$25$.'
      },
      {
        id: 'eq-21',
        topicId: 'equations_inequalities',
        prompt: 'Solve the equation: $3(x - 2) = 5x + 7$',
        choices: [
          '$x = -\\frac{13}{2}$',
          '$x = \\frac{13}{2}$',
          '$x = -\\frac{1}{2}$',
          '$x = -\\frac{9}{2}$'
        ],
        correctIndex: 0,
        hint: 'Expand $3x - 6 = 5x + 7$, then isolate $x$.',
        explanation: '$-6 - 7 = 5x - 3x \\implies -13 = 2x \\implies x = -\\frac{13}{2}$.'
      },
      {
        id: 'eq-22',
        topicId: 'equations_inequalities',
        prompt: 'A student solves $-\\frac{1}{3}x \\ge 6$ and writes $x \\ge -18$. What was the student’s mistake?',
        choices: [
          'They should have added $3$ instead of multiplying',
          'They forgot to flip the inequality sign when multiplying by $-3$',
          '$-3 \\times 6$ is $+18$, not $-18$',
          'They made no mistake'
        ],
        correctIndex: 1,
        hint: 'Multiplying both sides of an inequality by a negative number ($-3$) reverses the inequality symbol.',
        explanation: 'Multiplying by $-3$ flips $\\ge$ to $\\le$, so the correct answer is $x \\le -18$.'
      },
      {
        id: 'eq-23',
        topicId: 'equations_inequalities',
        prompt: 'Solve for $x$: $\\frac{2x + 7}{5} = 3$',
        choices: ['$x = 4$', '$x = 5$', '$x = 11$', '$x = -4$'],
        correctIndex: 0,
        hint: 'Multiply both sides by $5$ first: $2x + 7 = 15$.',
        explanation: '$2x = 8 \\implies x = 4$.'
      },
      {
        id: 'eq-24',
        topicId: 'equations_inequalities',
        prompt: 'Solve the inequality: $5x - 4 < 2x + 11$',
        choices: ['$x < 5$', '$x > 5$', '$x < \\frac{7}{3}$', '$x < 3$'],
        correctIndex: 0,
        hint: 'Subtract $2x$ ($3x - 4 < 11$), add $4$ ($3x < 15$), then divide by $3$.',
        explanation: '$3x < 15 \\implies x < 5$.'
      },
      {
        id: 'eq-25',
        topicId: 'equations_inequalities',
        prompt: 'How many solutions does the equation $2(3x + 4) = 6x + 8$ have?',
        choices: [
          'No solution',
          'Exactly one solution ($x = 0$)',
          'Infinitely many solutions',
          'Exactly two solutions'
        ],
        correctIndex: 2,
        hint: 'Distribute the left side and compare both sides.',
        explanation: '$6x + 8 = 6x + 8$ is always true for every real number $x$ (infinitely many solutions).'
      },
      {
        id: 'eq-26',
        topicId: 'equations_inequalities',
        prompt: 'How many solutions does $4(x - 1) = 4x + 5$ have?',
        choices: [
          'No solution',
          'Exactly one solution ($x = 9$)',
          'Infinitely many solutions',
          'Exactly one solution ($x = 0$)'
        ],
        correctIndex: 0,
        hint: 'Distribute $4(x - 1) = 4x - 4$ and subtract $4x$ from both sides.',
        explanation: '$-4 = 5$ is false, so there is no solution.'
      },
      {
        id: 'eq-27',
        topicId: 'equations_inequalities',
        prompt: 'Solve for $x$: $\\frac{3}{2}(4x - 6) = 21$',
        choices: ['$x = 5$', '$x = 6$', '$x = 8$', '$x = 10$'],
        correctIndex: 0,
        hint: 'Distribute $\\frac{3}{2}$ ($6x - 9 = 21$), or multiply both sides by $\\frac{2}{3}$ first.',
        explanation: '$6x - 9 = 21 \\implies 6x = 30 \\implies x = 5$.'
      },
      {
        id: 'eq-28',
        topicId: 'equations_inequalities',
        prompt: 'Solve the compound inequality: $-5 \\le 2x + 3 < 11$',
        choices: [
          '$-4 \\le x < 4$',
          '$-1 \\le x < 7$',
          '$-4 < x \\le 4$',
          '$-8 \\le x < 8$'
        ],
        correctIndex: 0,
        hint: 'Subtract $3$ from all three parts ($-8 \\le 2x < 8$), then divide all three parts by $2$.',
        explanation: '$-8 \\le 2x < 8 \\implies -4 \\le x < 4$.'
      },
      {
        id: 'eq-29',
        topicId: 'equations_inequalities',
        prompt: 'Solve for $x$: $7 - 4x = 3(2 - x) + 5$',
        choices: ['$x = -4$', '$x = 4$', '$x = -6$', '$x = 6$'],
        correctIndex: 0,
        hint: 'Simplify the right side first: $3(2 - x) + 5 = 6 - 3x + 5 = 11 - 3x$.',
        explanation: '$7 - 4x = 11 - 3x \\implies 7 - 11 = -3x + 4x \\implies x = -4$.'
      },
      {
        id: 'eq-30',
        topicId: 'equations_inequalities',
        prompt: 'If $-\\frac{3}{4}x - 2 \\ge 4$, which inequality represents all solutions for $x$?',
        choices: ['$x \\ge -8$', '$x \\le -8$', '$x \\le 8$', '$x \\ge -\\frac{9}{2}$'],
        correctIndex: 1,
        hint: 'Add $2$ ($-\\frac{3}{4}x \\ge 6$), then multiply by $-\\frac{4}{3}$ and FLIP the inequality sign.',
        explanation: '$x \\le 6 \\cdot \\left(-\\frac{4}{3}\\right) = -8$, so $x \\le -8$.'
      }
    ]
  }
];
