// Generated verbatim from scripts/cheat-sheet-core.cjs; checked by sync-cheat-sheet-source.cjs.
export const createCheatSheetGlossary = function createCheatSheetGlossary() {
  const range = (prefix, first, last) => Array.from({length: last - first + 1}, (_, i) => prefix + String(first + i).padStart(2, '0'));
  const knownIds = new Set([
    ...[1,2,3,5,6,7,8,9,12,13,14].map(n => 'T1-' + String(n).padStart(2,'0')),
    ...range('T1-DIGIT-',0,9), ...range('T1-CODE-',1,4), ...range('T2-',1,4), ...range('T2-',6,16),
    ...[1,3,4].map(n => 'T2-CODE-' + String(n).padStart(2,'0')), ...range('T3-',1,4), ...range('T3-',6,20),
    ...range('T3-CODE-',1,4), ...range('T4-',1,23), ...range('T4-CODE-',1,7), ...range('T5-',1,4)
  ]);
  const data = {
    parity: [['Parität', 'Parity'], ['Beim Teilen durch 2 bleibt entweder kein Rest oder ein Rest von 1. Gleiche Parität bedeutet gleicher Rest; unterschiedliche Parität bedeutet unterschiedlicher Rest.', 'Dividing a whole number by 2 leaves either no remainder or a remainder of 1. The same parity means the same remainder; different parity means different remainders.']],
    global_maximum: [['Globaler Höchstwert', 'Global maximum'], ['Die größte Ziffer im gesamten Code. Sie darf an mehreren Stellen vorkommen.', 'The largest digit in the entire code. It may appear in more than one place.']],
    global_minimum: [['Globaler Tiefstwert', 'Global minimum'], ['Die kleinste Ziffer im gesamten Code. Sie darf an mehreren Stellen vorkommen.', 'The smallest digit in the entire code. It may appear in more than one place.']],
    global_extrema: [['Globaler Extremwert', 'Global extreme value'], ['Damit ist die kleinste oder die größte Ziffer im gesamten Code gemeint. Diese Ziffer darf mehrfach vorkommen.', 'This means the smallest or largest digit in the entire code. That digit may appear more than once.']],
    number_line: [['Zahlenstrahl', 'Number line'], ['Eine Linie, auf der Zahlen von klein nach groß stehen. Ganze Zahlen direkt nebeneinander unterscheiden sich um 1.', 'A line with numbers arranged from smallest to largest. Neighboring whole numbers differ by 1.']],
    after_first_minimum: [['Nach dem ersten Minimum', 'After the first minimum'], ['Die Ziffer direkt rechts neben der ersten kleinsten Ziffer im Code. Bei mehreren gleichen kleinsten Ziffern zählt die am weitesten links.', 'The digit directly to the right of the first smallest digit in the code. If the smallest digit appears more than once, use the leftmost occurrence.']],
    first_median: [['Erstes Vorkommen des Medians', 'First occurrence of the median'], ['Ordne die Zahlen von klein nach groß. Nimm die Zahl in der Mitte. Liegen zwei Zahlen in der Mitte, zähle beide zusammen und teile das Ergebnis durch 2. Gemeint ist die erste passende Ziffer von links im ursprünglichen Code.', 'Put the numbers in order from smallest to largest. Take the middle number. If two numbers are in the middle, add them together and divide the result by 2. Use the first matching digit from the left in the original code.']],
    after_first_prime: [['Nach der ersten Primzahl', 'After the first prime digit'], ['Eine Primzahl ist eine ganze Zahl größer als 1, die nur durch 1 und sich selbst ohne Rest teilbar ist. Von links zählt die erste solche Ziffer. Gemeint ist die Ziffer direkt rechts daneben.', 'A prime number is a whole number greater than 1 that can be divided only by 1 and itself without leaving a remainder. Starting from the left, find the first such digit. The digit directly to its right is meant.']],
    before_last_prime: [['Vor der letzten Primzahl', 'Before the last prime digit'], ['Eine Primzahl ist eine ganze Zahl größer als 1, die nur durch 1 und sich selbst ohne Rest teilbar ist. Von rechts zählt die erste solche Ziffer. Gemeint ist die Ziffer direkt links daneben.', 'A prime number is a whole number greater than 1 that can be divided only by 1 and itself without leaving a remainder. Starting from the right, find the first such digit. The digit directly to its left is meant.']],
    strict_between: [['Strikt zwischen', 'Strictly between'], ['Die Zahl ist größer als die kleinere der beiden Zahlen und kleiner als die größere. Sie ist mit keiner der beiden gleich.', 'It is bigger than the smaller number and smaller than the bigger one. It cannot be the same as either.']],
    before_last_maximum: [['Vor dem letzten Maximum', 'Before the last maximum'], ['Die Ziffer direkt links neben der letzten größten Ziffer im Code. Bei mehreren gleichen größten Ziffern zählt die am weitesten rechts.', 'The digit directly to the left of the last largest digit in the code. If the largest digit appears more than once, use the rightmost occurrence.']],
    divisor: [['Teiler', 'Divisor'], ['Ein Teiler ist eine Zahl außer 0, durch die du eine andere Zahl ohne Rest teilen kannst.', 'A divisor is a number other than 0 that you can divide another number by without leaving a remainder.']],
    extrema: [['Extremwert', 'Extreme value'], ['Damit ist die kleinste oder größte Zahl in einer Gruppe gemeint.', 'This means the smallest or largest number in a group.']],
    sum: [['Summe', 'Sum'], ['Das Ergebnis, wenn du Zahlen addierst (zusammenzählst).', 'The result of addition (counting numbers together).']],
    difference: [['Differenz', 'Difference'], ['Das Ergebnis, wenn du eine Zahl von einer anderen subtrahierst (abziehst).', 'The result of subtraction (taking one number away from another).']],
    product: [['Produkt', 'Product'], ['Das Ergebnis, wenn du eine Zahl mit einer anderen multiplizierst (malnimmst).', 'The result of multiplication (working out one number times another).']],
    quotient: [['Quotient', 'Quotient'], ['Das Ergebnis, wenn du eine Zahl durch eine andere dividierst (teilst).', 'The result of division (sharing a number into equal groups).']],
    digit_sum: [['Quersumme', 'Digit sum'], ['Zähle die einzelnen Ziffern einer Zahl zusammen.', 'Add together the individual digits of a number.']],
    even: [['Gerade Zahl', 'Even number'], ['Eine gerade Zahl lässt sich ohne Rest durch 2 teilen; auch 0 ist gerade.', 'An even number divides by 2 with no remainder; 0 is even too.']],
    odd: [['Ungerade Zahl', 'Odd number'], ['Bei einer ungeraden Zahl bleibt beim Teilen durch 2 ein Rest von 1.', 'An odd number leaves a remainder of 1 when divided by 2.']],
    prime: [['Primzahl', 'Prime number'], ['Eine Primzahl ist eine ganze Zahl größer als 1, die nur durch 1 und sich selbst ohne Rest teilbar ist.', 'A prime number is a whole number greater than 1 that can be divided only by 1 and itself without leaving a remainder.']],
    composite: [['Zusammengesetzte Zahl', 'Composite number'], ['Eine zusammengesetzte Zahl ist eine ganze Zahl größer als 1, die sich auch durch eine andere Zahl als 1 und sich selbst ohne Rest teilen lässt.', 'A composite number is a whole number greater than 1 that can be divided by another number besides 1 and itself without leaving a remainder.']],
    power_two: [['Zweierpotenz', 'Power of two'], ['Beginne mit 1. Diese Zahl gehört schon dazu. Für jede nächste Zahl rechnest du die vorherige Zahl mal 2.', 'Start with 1. This number already counts. To get each next number, work out the previous number times 2.']],
    square: [['Quadratzahl', 'Square number'], ['Eine Zahl, die entsteht, wenn du eine ganze Zahl mal sich selbst rechnest. Auch 0 gehört dazu.', 'A number you get when you work out a whole number times itself. Zero counts too.']],
    cube: [['Kubikzahl', 'Cube number'], ['Eine Zahl, die entsteht, wenn du eine ganze Zahl mal sich selbst und das Ergebnis noch einmal mal dieselbe Zahl rechnest.', 'A number you get when you work out a whole number times itself, then work out that result times the same number again.']],
    fibonacci: [['Fibonacci-Folge', 'Fibonacci sequence'], ['Beginne mit 0 und 1. Für jede nächste Zahl zählst du die beiden letzten Zahlen zusammen.', 'Start with 0 and 1. To get each next number, add the last two numbers together.']],
    factorial: [['Fakultät', 'Factorial'], ['Bei einer ganzen Zahl größer als 1 rechnest du die Zahl mal alle kleineren ganzen Zahlen bis zur 1. Für 0 und 1 ist das Ergebnis 1.', 'For a whole number greater than 1, work out that number times every smaller whole number down to 1. For 0 and 1, the result is 1.']],
    triangular: [['Dreieckszahl', 'Triangular number'], ['Zähle die ganzen Zahlen ab 1 der Reihe nach zusammen. Das Ergebnis heißt Dreieckszahl. Auch 0 zählt dazu.', 'Add the whole numbers starting at 1 in order. The total is a triangular number. Zero counts too.']],
    addition_identity: [['Neutrales Element der Addition', 'Additive identity'], ['Wenn du 0 dazuzählst, bleibt die Zahl unverändert.', 'Adding 0 to a number leaves it unchanged.']],
    multiplication_identity: [['Neutrales Element der Multiplikation', 'Multiplicative identity'], ['Wenn du eine Zahl mal 1 rechnest, bleibt sie unverändert.', 'Working out a number times 1 leaves it unchanged.']],
    divisibility: [['Ohne Rest teilbar', 'Divisible without remainder'], ['Wenn du eine Zahl durch eine andere teilst, bleibt kein Rest übrig.', 'When you divide one number by another, nothing is left over.']],
    remainder: [['Rest beim Teilen', 'Remainder'], ['Der Rest ist das, was beim Aufteilen in gleich große Gruppen übrig bleibt und keine weitere volle Gruppe ergibt.', 'The remainder is what is left when you make equal groups and cannot fill another whole group.']],
    average: [['Durchschnitt', 'Average'], ['Zähle alle Zahlen zusammen. Teile das Ergebnis durch die Anzahl dieser Zahlen.', 'Add all the numbers together. Divide the result by how many numbers there are.']],
    median: [['Median', 'Median'], ['Ordne die Zahlen von klein nach groß. Nimm die Zahl in der Mitte. Liegen zwei Zahlen in der Mitte, zähle beide zusammen und teile das Ergebnis durch 2.', 'Put the numbers in order from smallest to largest. Take the number in the middle. If two numbers are in the middle, add them together and divide the result by 2.']],
    arithmetic_sequence: [['Arithmetische Folge', 'Arithmetic sequence'], ['Von einer Zahl zur nächsten zählst du immer gleich viel dazu oder ziehst immer gleich viel ab. Die Zahlen dürfen auch alle gleich bleiben.', 'From one number to the next, always add the same amount or always take away the same amount. The numbers can also all stay the same.']],
    palindrome: [['Palindrom', 'Palindrome'], ['Von links und von rechts gelesen ist die Reihenfolge der Zeichen genau gleich.', 'The characters are in exactly the same order when read from the left or from the right.']],
    strict_order: [['Strenge Reihenfolge', 'Strict order'], ['Aufsteigend: Jede nächste Zahl ist größer. Absteigend: Jede nächste Zahl ist kleiner. Gleiche Zahlen dürfen nicht nebeneinanderstehen.', 'Increasing: each next number is larger. Decreasing: each next number is smaller. Equal numbers cannot be next to each other.']],
    minimum: [['Minimum', 'Minimum'], ['Das Minimum ist der kleinste Wert einer Gruppe.', 'The minimum is the smallest value in a group.']],
    maximum: [['Maximum', 'Maximum'], ['Das Maximum ist der größte Wert einer Gruppe.', 'The maximum is the largest value in a group.']],
    frequency: [['Häufigkeit', 'Frequency'], ['Die Häufigkeit sagt, wie oft etwas vorkommt.', 'Frequency tells you how often something occurs.']],
    place_value: [['Stellenwert', 'Place value'], ['Eine Stelle weiter links zählt eine Ziffer zehnmal so viel.', 'Moving the same digit one place to the left makes it worth ten times as much.']],
    order_operations: [['Punkt vor Strich', 'Order of operations'], ['Rechne mal und geteilt zuerst, plus und minus danach.', 'Work out times and divided by first, then plus and minus.']],
    parentheses: [['Klammern', 'Brackets'], ['Rechne zuerst aus, was zwischen ( und ) steht.', 'Work out what is between ( and ) first.']]
  };
  // Only explicit mathematical terminology is annotated; everyday wording stays plain.
  const rules = [
    ["parity","Parität(?:en)?","parity",["T1-09","T2-04","T4-03"]],
    ["global_maximum","global(?:e|en|er|em|es) (?:Höchstwert(?:e|en|es|s)?|Maximum(?:s)?)","global (?:maximum(?:s)?|maxima)"],
    ["global_minimum","global(?:e|en|er|em|es) (?:Tiefstwert(?:e|en|es|s)?|Minimum(?:s)?)","global (?:minimum(?:s)?|minima)"],
    ["global_extrema","global(?:e|en|er|em|es) Extremwert(?:e|en|es|s)?","global extreme value(?:s)?"],
    ["number_line","Zahlenstrahl(?:s)?","number line",["T2-08"]],
    ["after_first_minimum","(?:die Zahl )?unmittelbar nach dem ersten Vorkommen des Minimums","(?:the digit )?immediately after the first occurrence of the minimum",["T5-03"]],
    ["first_median","(?:der )?Median des Codes an seinem ersten Vorkommen","(?:the )?median of the code at its first occurrence",["T5-03"]],
    ["after_first_prime","(?:die Zahl )?unmittelbar nach der ersten Primzahl","(?:the digit )?immediately after the first prime digit",["T5-03","T3-CODE-01","T3-CODE-04","T4-CODE-02","T4-CODE-05"]],
    ["before_last_prime","(?:die Zahl )?unmittelbar vor der letzten Primzahl","(?:the digit )?immediately before the last prime digit",["T5-03","T3-CODE-02","T3-CODE-04"]],
    ["strict_between","strikt zwischen|zwischen","strictly between|between",["T4-CODE-02","T4-CODE-06","T2-CODE-01","T2-CODE-03"]],
    ["divisor","(?!)","divides",["T1-DIGIT-05"]],
    ['before_last_maximum', '(?:die Zahl )?unmittelbar vor dem letzten Vorkommen des Maximums', '(?:the digit )?immediately before the last occurrence of the maximum', ['T5-03']],
    ['addition_identity', 'neutral(?:e|en|es|er) Element der Addition', 'additive identity', ['T1-DIGIT-00']],
    ['multiplication_identity', 'neutral(?:e|en|es|er) Element der Multiplikation', 'multiplicative identity', ['T1-DIGIT-01']],
    ['divisor', 'Teiler(?:n|s)?', 'divisor(?:s)?'],
    ['extrema', 'Extremwert(?:e|en|s)?', 'extreme value(?:s)?'],
    ['digit_sum', 'Quersumme(?:n)?', 'digit sum(?:s)?'],
    ['sum', 'Summe(?:n)?', 'sum(?:s)?'], ['difference', 'Differenz(?:en)?', 'difference(?:s)?'],
    ['product', 'Produkt(?:e|en|es|s)?', 'product(?:s)?'], ['quotient', 'Quotient(?:en)?', 'quotient(?:s)?'],
    ['odd', 'ungerad(?:e|en|er|es)', 'odd'], ['even', 'gerad(?:e|en|er|es)', 'even'],
    ['prime', 'Primzahl(?:en)?', 'prime(?: number(?:s)?| digit(?:s)?)?'],
    ['composite', 'zusammengesetzte(?:n|r|s)? Zahl(?:en)?', 'composite(?: number(?:s)?| digit(?:s)?)?'],
    ['power_two', 'Zweierpotenz(?:en)?', 'power(?:s)? of two'],
    ['square', 'Quadratzahl(?:en)?|Quadrat(?:e|s)?', 'square(?: number(?:s)?)?'],
    ['cube', 'Kubikzahl(?:en)?|Kubus', 'cube(?: number(?:s)?)?'],
    ['fibonacci', 'Fibonacci(?:[-‐‑– ](?:Folge|Zahl(?:en)?))?', 'Fibonacci(?: sequence| number(?:s)?)?'],
    ['factorial', 'Fakultätszahl(?:en)?|Fakultät(?:en)?', 'factorial(?: number(?:s)?)?'],
    ['triangular', 'Dreieckszahl(?:en)?', 'triangular number(?:s)?'],
    ['divisibility', 'ohne Rest teilbar|teilbar', 'divisible'], ['remainder', 'gleiche(?:n|r|s)? Rest|Rest', 'same remainder|remainder'],
    ['average', 'Durchschnitt(?:s)?|Mittelwert(?:e|s)?', 'average'], ['median', 'Median(?:s)?', 'median'],
    ['arithmetic_sequence', 'arithmetische(?:n|r)? Folge|gleichmäßige(?:n|r)? Zahlenfolge', 'arithmetic sequence', ['T3-06','T4-13','T5-03']],
    ['palindrome', 'Palindromzahl(?:en)?|Palindrom(?:e|s)?', 'palindrome(?:s)?'],
    ['strict_order', '(?:streng|strikt)(?:e|en|er)? (?:aufsteigend|absteigend|größer|kleiner)(?:e|en|er)?', 'strictly (?:ascending|descending|increasing|decreasing|greater|smaller)'],
    ['minimum', 'Minimum(?:s)?|Minima', 'minimum(?:s)?|minima'], ['maximum', 'Maximum(?:s)?|Maxima', 'maximum(?:s)?|maxima'],
    ['frequency', 'Häufigkeit', 'frequency'],
    ['place_value', 'Stellenwert', 'place value', ['T2-12','T3-20']],
    ['order_operations', 'Punkt vor Strich', 'order of operations', ['T3-17','T4-23']],
    ['parentheses', 'Klammern?', 'brackets?|parentheses', ['T3-18']]
  ];
  // DEC02_RULE_HELP: complete digit classes and ID-bound operator help.
  Object.assign(data, {
  "triangle_sides": [
    [
      "Drei Seiten eines Dreiecks",
      "Three sides of a triangle"
    ],
    [
      "Die drei Ziffern sind die Längen der drei Seiten. Jede muss größer als 0 sein. Zähle die beiden kleineren Zahlen zusammen. Das Ergebnis muss größer als die größte Zahl sein. Genau gleich reicht nicht.",
      "The three digits are the lengths of the three sides. Each must be greater than 0. Add the two smaller numbers together. The result must be greater than the largest number. Being exactly equal is not enough."
    ]
  ],
  "code_distance": [
    [
      "Zwei Abstände vergleichen",
      "Compare two distances"
    ],
    [
      "Gemeint sind die Ziffernwerte, nicht die Nummern der Stellen.\n1. Suche die im Hinweis genannte größte oder kleinste Ziffer im ganzen Code.\n2. Berechne den Abstand der ersten genannten Ziffer zu diesem Wert: größer minus kleiner.\n3. Berechne genauso den zweiten Abstand. Vergleiche die beiden Ergebnisse.\nEin Abstand größer als 0 bedeutet: Die verglichenen Werte dürfen nicht gleich sein.",
      "Use the digit values, not the position numbers.\n1. Find the largest or smallest digit in the whole code, as stated in the hint.\n2. Find the distance from the first digit to that value: larger minus smaller.\n3. Find the second distance in the same way. Compare the two results.\nA distance greater than 0 means the compared values cannot be equal."
    ]
  ],
  "code_prime_max": [
    [
      "Größte Primzahl im Code",
      "Largest prime digit in the code"
    ],
    [
      "Suche im Code nach den Ziffern 2, 3, 5 und 7. Nimm die größte davon, die wirklich im Code vorkommt. Gemeint ist also nicht automatisch die 7.",
      "Look for the digits 2, 3, 5 and 7 in the code. Take the largest one that actually appears. This does not automatically mean 7."
    ]
  ],
  "primes_in_code": [
    [
      "Primzahlen im Code",
      "Prime digits in the code"
    ],
    [
      "Hier zählen nur die Ziffern 2, 3, 5 und 7, die wirklich im Code vorkommen. Bei „jede“ oder „sämtliche“ muss der Vergleich für alle diese vorkommenden Werte stimmen.",
      "Only the digits 2, 3, 5 and 7 that actually appear in the code count here. With “every” or “all”, the comparison must hold for all those values that appear."
    ]
  ],
  "code_even_min": [
    [
      "Kleinste gerade Ziffer im Code",
      "Smallest even digit in the code"
    ],
    [
      "Suche im Code nach 0, 2, 4, 6 und 8. Nimm davon die kleinste Ziffer, die wirklich vorkommt. Auch 0 zählt, wenn sie im Code steht.",
      "Look for 0, 2, 4, 6 and 8 in the code. Take the smallest one that actually appears. Zero counts if it appears."
    ]
  ],
  "code_odd_max": [
    [
      "Größte ungerade Ziffer im Code",
      "Largest odd digit in the code"
    ],
    [
      "Suche im Code nach 1, 3, 5, 7 und 9. Nimm davon die größte Ziffer, die wirklich vorkommt. Gemeint ist nicht automatisch die 9.",
      "Look for 1, 3, 5, 7 and 9 in the code. Take the largest one that actually appears. This does not automatically mean 9."
    ]
  ],
  "before_first_prime": [
    [
      "Vor der ersten Primzahl",
      "Before the first prime digit"
    ],
    [
      "Suche von links die erste Ziffer aus 2, 3, 5 und 7. Gemeint ist die Ziffer genau einen Platz links daneben. Es geht um die erste passende Stelle, nicht um die kleinste Primzahl.",
      "Starting from the left, find the first digit from 2, 3, 5 and 7. Use the digit exactly one place to its left. “First” means the first matching place, not the smallest prime digit."
    ]
  ],
  "after_last_prime": [
    [
      "Nach der letzten Primzahl",
      "After the last prime digit"
    ],
    [
      "Suche von links die letzte Ziffer aus 2, 3, 5 und 7. Gemeint ist die Ziffer genau einen Platz rechts daneben. Es geht um die letzte passende Stelle, nicht um die größte Primzahl.",
      "Starting from the left, find the last digit from 2, 3, 5 and 7. Use the digit exactly one place to its right. “Last” means the last matching place, not the largest prime digit."
    ]
  ],
  "outer_prime_neighbors": [
    [
      "Äußere Primzahlnachbarn",
      "Outer neighbors of prime digits"
    ],
    [
      "Suche von links die erste und die letzte Ziffer aus 2, 3, 5 und 7. Nimm die Ziffer links neben der ersten und die Ziffer rechts neben der letzten. Das sind die beiden äußeren Nachbarn.",
      "Starting from the left, find the first and last digit from 2, 3, 5 and 7. Take the digit to the left of the first and the digit to the right of the last. Those are the two outer neighbors."
    ]
  ],
  "extremum_neighbor": [
    [
      "Nachbar einer kleinsten oder größten Ziffer",
      "Neighbor of a smallest or largest digit"
    ],
    [
      "Suche zuerst die im Hinweis genannte kleinste oder größte Ziffer. Bei „erstes Vorkommen“ zählt ihre erste Stelle von links, bei „letztes Vorkommen“ ihre letzte. Gehe dann genau einen Platz nach links für „vor“ oder nach rechts für „nach“. Nimm die Ziffer dort.",
      "First find the smallest or largest digit named in the hint. “First occurrence” means its first place from the left; “last occurrence” means its last place. Then move exactly one place left for “before” or right for “after”. Use the digit there."
    ]
  ],
  "two_distinct_primes": [
    [
      "Zwei verschiedene Primzahlen zusammenzählen",
      "Add two different prime digits"
    ],
    [
      "Wähle zwei verschiedene Zahlen aus 2, 3, 5 und 7 und zähle sie zusammen. Du darfst dieselbe Zahl dabei nicht zweimal nehmen. Die Liste zeigt alle einstelligen Ergebnisse.",
      "Choose two different numbers from 2, 3, 5 and 7 and add them together. You cannot use the same number twice. The list shows every single-digit result."
    ]
  ],
  "composed_number": [
    [
      "Ziffern als eine Zahl lesen",
      "Read digits as one number"
    ],
    [
      "Lies die genannten Ziffern in der angegebenen Reihenfolge hintereinander. Die erste steht links. Zähle sie nicht zusammen. Eine echte zwei- oder dreistellige Zahl beginnt nicht mit 0.",
      "Read the named digits next to each other in the stated order. The first is on the left. Do not add them together. A true two- or three-digit number does not start with 0."
    ]
  ],
  "mirrored_five": [
    [
      "Spiegelstellen und Abstand zur 5",
      "Mirrored positions and distance from 5"
    ],
    [
      "Spiegelstellen liegen gleich weit vom linken und rechten Rand: erste und letzte, zweite und vorletzte. Vergleiche dann die Ziffernwerte mit der Zahl 5. Rechne jeweils größer minus kleiner. Die beiden Ergebnisse müssen gleich sein. Gemeint ist die Zahl 5, nicht die fünfte Stelle.",
      "Mirrored positions are equally far from the left and right ends: first and last, second and second-last. Then compare the digit values with the number 5. Work out larger minus smaller each time. The two results must be equal. This means the number 5, not the fifth position."
    ]
  ],
  "twice_half": [
    [
      "Doppelt oder halb so groß",
      "Twice or half as large"
    ],
    [
      "Doppelt heißt: Nimm den anderen Wert mal 2. Halb heißt: Teile den anderen Wert durch 2. Beachte im Hinweis, welche Ziffer die doppelte oder die halbe sein soll.",
      "Twice means work out the other value times 2. Half means divide the other value by 2. Check which digit the hint says must be twice or half as large."
    ]
  ],
  "pattern_abab": [
    [
      "Muster A-B-A-B",
      "A-B-A-B pattern"
    ],
    [
      "Die erste und dritte genannte Ziffer sind gleich. Die zweite und vierte sind ebenfalls gleich. Die beiden Gruppen haben unterschiedliche Werte. Benutze die Reihenfolge der genannten Stellen.",
      "The first and third named digits are equal. The second and fourth are equal too. The two groups have different values. Use the order of the named positions."
    ]
  ],
  "pattern_aabb": [
    [
      "Muster A-A-B-B",
      "A-A-B-B pattern"
    ],
    [
      "Die ersten beiden genannten Ziffern sind gleich. Die letzten beiden sind ebenfalls gleich. Die beiden Paare haben unterschiedliche Werte. Benutze die Reihenfolge der genannten Stellen.",
      "The first two named digits are equal. The last two are equal too. The two pairs have different values. Use the order of the named positions."
    ]
  ],
  "pattern_abcabc": [
    [
      "Derselbe Dreierblock zweimal",
      "The same three-digit block twice"
    ],
    [
      "Die ersten drei genannten Ziffern wiederholen sich an den nächsten drei genannten Stellen in derselben Reihenfolge. Im Dreierblock müssen mindestens zwei unterschiedliche Werte vorkommen. Es müssen nicht drei unterschiedliche Werte sein.",
      "The first three named digits repeat at the next three named positions in the same order. The three-digit block must contain at least two different values. It does not need three different values."
    ]
  ],
  "ordered_values": [
    [
      "Ziffern in der genannten Reihenfolge vergleichen",
      "Compare digits in the stated order"
    ],
    [
      "Lies die Ziffern in der Reihenfolge, die der Hinweis nennt. Sortiere sie nicht neu. Bei „größer“ muss jede nächste Ziffer wirklich größer sein, bei „kleiner“ wirklich kleiner. Gleiche Werte reichen nicht.",
      "Read the digits in the order named by the hint. Do not sort them. With “greater”, each next digit must really be greater; with “smaller”, each must be smaller. Equal values are not enough."
    ]
  ],
  "last_result_digit": [
    [
      "Letzte Ziffer eines Ergebnisses",
      "Last digit of a result"
    ],
    [
      "Rechne zuerst die im Hinweis genannte Aufgabe aus. Nimm vom fertigen Ergebnis nur die Ziffer ganz rechts. Mit dieser Ziffer wird die andere genannte Ziffer verglichen.",
      "First work out the calculation in the hint. Take only the rightmost digit of the final result. That is the digit to compare with the other named digit."
    ]
  ],
  "product_digit_sum": [
    [
      "Erst malnehmen, dann Ziffern zusammenzählen",
      "Work out times, then add the digits"
    ],
    [
      "Nimm zuerst die beiden genannten Ziffern miteinander mal. Zähle danach die einzelnen Ziffern dieses Ergebnisses zusammen. Dieses neue Ergebnis wird mit der dritten genannten Ziffer verglichen.",
      "First work out the two named digits times each other. Then add together the individual digits of that result. Compare this new result with the third named digit."
    ]
  ],
  "equal_counts": [
    [
      "Gleiche Ziffernwerte zählen",
      "Count equal digit values"
    ],
    [
      "Betrachte nur die im Hinweis genannten Stellen. Zähle, wie oft derselbe Ziffernwert dort vorkommt. Gleiche Werte zählen auch dann zusammen, wenn sie an verschiedenen Stellen stehen.",
      "Look only at the positions named in the hint. Count how often each digit value appears there. Equal values count together even when they are in different positions."
    ]
  ],
  "six_pair_sums": [
    [
      "Drei Paare aus sechs genannten Stellen",
      "Three pairs from six named positions"
    ],
    [
      "Nimm nur die sechs im Hinweis genannten Stellen, in der genannten Reihenfolge. Zähle erste und sechste, zweite und fünfte sowie dritte und vierte Ziffer jeweils zusammen. Die drei Ergebnisse müssen gleich sein. Es geht nicht um die Randstellen des gesamten Codes.",
      "Use only the six named positions, in the stated order. Add the first and sixth digits, the second and fifth, and the third and fourth. The three results must be equal. This does not mean the ends of the whole code."
    ]
  ],
  "position_groups": [
    [
      "Gerade und ungerade Stellennummern",
      "Even and odd position numbers"
    ],
    [
      "Zähle die Stellen von links ab 1. Für eine Gruppe nimmst du die Ziffern an den Stellen 1, 3, 5 und so weiter; für die andere die an 2, 4, 6 und so weiter. Zähle die Ziffern jeder Gruppe zusammen. Entscheidend ist die Stellennummer, nicht ob die Ziffer selbst gerade oder ungerade ist.",
      "Count positions from the left starting at 1. One group uses the digits at positions 1, 3, 5 and so on; the other uses 2, 4, 6 and so on. Add the digits in each group. The position number matters, not whether the digit itself is even or odd."
    ]
  ],
  "right_counting": [
    [
      "Für diesen Hinweis von rechts zählen",
      "Count from the right for this hint"
    ],
    [
      "Für diesen Hinweis ist die ganz rechte Stelle die Nummer 1. Daneben nach links kommt Nummer 2 und so weiter. Vergleiche die Ziffern an den so gefundenen Stellen. Die Ziffern selbst werden nicht umgedreht.",
      "For this hint, the rightmost position is number 1. The next one to the left is number 2, and so on. Compare the digits at the positions you find this way. Do not reverse the digits themselves."
    ]
  ],
  "outer_code_values": [
    [
      "Erste und letzte Codeziffer",
      "First and last digit of the code"
    ],
    [
      "Betrachte die ganz linke und die ganz rechte Ziffer des gesamten Codes. Beide müssen größer als die kleinste Ziffer im Code und kleiner als die größte sein. Keine der beiden darf selbst der kleinste oder größte Wert sein.",
      "Look at the leftmost and rightmost digits of the whole code. Both must be greater than its smallest digit and smaller than its largest. Neither end digit may itself be the smallest or largest value."
    ]
  ],
  "first_even_last_odd": [
    [
      "Erste gerade und letzte ungerade Ziffer",
      "First even and last odd digit"
    ],
    [
      "Suche von links die erste gerade Ziffer und die letzte ungerade Ziffer. „Erste“ und „letzte“ meinen die passenden Stellen in der Reihenfolge des Codes, nicht den kleinsten oder größten Wert.",
      "Starting from the left, find the first even digit and the last odd digit. “First” and “last” mean matching places in the order of the code, not the smallest or largest value."
    ]
  ],
  "fixed_digit_rule": [
    [
      "Eine feste Zifferneigenschaft",
      "A fixed digit property"
    ],
    [
      "Bestimme zuerst die im Hinweis beschriebene Zahl. Führe erst danach die genannte Rechnung aus. Die Liste bezieht sich allein auf diese feste mathematische Eigenschaft.",
      "First find the number described by the hint. Only then carry out the stated calculation. The list refers only to that fixed mathematical property."
    ]
  ],
  "two_sums_distance": [
    [
      "Abstand zwischen zwei Ergebnissen",
      "Distance between two results"
    ],
    [
      "Zähle zuerst die Ziffern der ersten Gruppe zusammen, dann die der zweiten Gruppe. Ziehe die kleinere Gesamtzahl von der größeren ab. Dieses Ergebnis ist der Abstand zwischen den beiden Ergebnissen.",
      "First add the digits in one group, then those in the other group. Take the smaller total away from the larger total. That is the distance between the two results."
    ]
  ]
});
  data.parity = [['Parität', 'Parity'], ['Gemeint ist: gerade oder ungerade. Gleiche Parität heißt beide gerade oder beide ungerade. Unterschiedliche Parität heißt eine gerade und eine ungerade Zahl.', 'This means even or odd. The same parity means both even or both odd. Different parity means one even and one odd number.']];
  data.composite = [['Zusammengesetzte Zahl', 'Composite number'], ['Eine ganze Zahl größer als 1, die keine Primzahl ist. Sie lässt sich außer durch 1 und sich selbst auch durch eine weitere ganze Zahl ohne Rest teilen. Diese passenden Zahlen zum Teilen heißen Teiler. Es gibt also mehr als zwei Teiler.', 'A whole number greater than 1 that is not prime. It can be divided by another whole number besides 1 and itself without a remainder. Those numbers you can divide by are called divisors. There are more than two of them.']];
  data.arithmetic_sequence = [['Gleicher Schritt', 'The same step'], ['Gehe in der genannten Reihenfolge immer um gleich viel weiter: jedes Mal hinauf oder jedes Mal hinunter. Der Schritt darf hier nicht 0 sein.', 'Follow the stated order. Go up by the same amount each time, or down by the same amount each time. The step here cannot be 0.']];
  const digitSets = {even:[0,2,4,6,8],odd:[1,3,5,7,9],prime:[2,3,5,7],composite:[4,6,8,9],power_two:[1,2,4,8],square:[0,1,4,9],cube:[0,1,8],fibonacci:[0,1,2,3,5,8],factorial:[1,2,6],triangular:[0,1,3,6],addition_identity:[0],multiplication_identity:[1]};
  const group = (label, values) => Object.freeze({label, values:Object.freeze([...values])});
  const groupsFor = (id, language, hintId) => {
    const de=language==='de', values=digitSets[['fixed_digit_rule','two_distinct_primes'].includes(id)?'prime':id];
    const groups=values ? [group(de?'Passende Ziffern (0–9)':'Matching digits (0–9)',values)] : [];
    if (id==='parity' || id==='first_even_last_odd') groups.push(group(de?'Gerade Ziffern':'Even digits',digitSets.even),group(de?'Ungerade Ziffern':'Odd digits',digitSets.odd));
    const primeHelpers=['code_prime_max','primes_in_code','before_first_prime','after_last_prime','after_first_prime','before_last_prime','outer_prime_neighbors'];
    if(primeHelpers.includes(id))groups.push(group(de?'Primziffern (0–9)':'Prime digits (0–9)',digitSets.prime));
    if(id==='code_even_min')groups.push(group(de?'Gerade Ziffern (0–9)':'Even digits (0–9)',digitSets.even));
    if(id==='code_odd_max')groups.push(group(de?'Ungerade Ziffern (0–9)':'Odd digits (0–9)',digitSets.odd));
    if(id==='triangle_sides')groups.push(group(de?'Einzelne Seitenziffern (0–9)':'Individual side digits (0–9)',[1,2,3,4,5,6,7,8,9]));
    return Object.freeze(groups);
  };
  rules.unshift(...[
  [
    "triangle_sides",
    "Seitenlängen(?: eines)? Dreiecks|Dreieck(?:s)?",
    "side lengths of a triangle|triangle",
    [
      "T3-14"
    ]
  ],
  [
    "code_distance",
    "(?:.+ liegt näher|Der Abstand .+ ist kleiner).+",
    "(?:Position .+ is closer|The digit .+ is closer).+",
    [
      "T2-CODE-04"
    ]
  ],
  [
    "code_prime_max",
    "größte(?:n|r)?(?: im Code vorkommende(?:n|r)?)? Primzahl(?:en)?(?: (?:im|des) Code(?:s)?)?",
    "largest prime digit(?: in the code)?",
    [
      "T1-CODE-01",
      "T2-CODE-01",
      "T2-CODE-03",
      "T4-CODE-01",
      "T4-CODE-02",
      "T4-CODE-07"
    ]
  ],
  [
    "primes_in_code",
    "jede(?:r|n)?(?: im Code vorkommende(?:n|r)?)? Primzahl(?:en)?(?: des Codes)?|sämtliche Primzahlen des Codes",
    "every prime digit in the code|all prime digits in the code",
    [
      "T2-CODE-03",
      "T4-CODE-01"
    ]
  ],
  [
    "code_even_min",
    "kleinste(?:n|r)? gerade(?:n|r)? (?:Zahl|Ziffer)(?: im Code)?",
    "smallest even(?: digits?)?(?: in the code)?",
    [
      "T1-CODE-02",
      "T2-CODE-01",
      "T4-CODE-02",
      "T4-CODE-07"
    ]
  ],
  [
    "code_odd_max",
    "größte(?:n|r)? ungerade(?:n|r)? (?:Zahl|Ziffer)(?: im Code)?",
    "largest odd(?: digits?)?(?: in the code)?",
    [
      "T2-CODE-01",
      "T4-CODE-02"
    ]
  ],
  [
    "arithmetic_sequence",
    "gleiche(?:m|n|r|s)? Schritt|gleichbleibende(?:m|n|r)? Abstand|gleichmäßige(?:n|r)? Zahlenfolge|arithmetische(?:n|r)? Folge",
    "same step(?: in this order)?|arithmetic sequence(?: with a constant interval)?",
    [
      "T3-06",
      "T4-13",
      "T5-03"
    ]
  ],
  [
    "before_first_prime",
    "(?:die Zahl )?unmittelbar vor der ersten Primzahl|vor der ersten Primzahl(?: von links)?",
    "(?:the digit )?immediately before the first prime digit",
    [
      "T4-CODE-03"
    ]
  ],
  [
    "after_last_prime",
    "(?:die Zahl )?unmittelbar nach der letzten Primzahl",
    "(?:the digit )?immediately after the last prime digit",
    [
      "T4-CODE-03"
    ]
  ],
  [
    "outer_prime_neighbors",
    "(?:die )?(?:beiden )?äußeren Primzahlnachbarn",
    "outer neighbors of prime digits",
    [
      "T4-CODE-03"
    ]
  ],
  [
    "extremum_neighbor",
    ".+(?:vor|nach).+(?:Vorkommen|kleinsten|größten).+",
    ".+(?:before|after).+(?:occurrence|smallest|largest).+",
    [
      "T3-CODE-03"
    ]
  ],
  [
    "order_operations",
    "(?:Die (?:Summe|Differenz) aus .+Produkt.+|Position .+[+×].+)",
    "(?:The (?:sum|difference) .+product.+|Position .+[+×].+)",
    [
      "T3-17",
      "T4-23"
    ]
  ],
  [
    "parentheses",
    "Das Produkt aus .+(?:Summe|Differenz).+",
    "The product .+(?:sum|difference).+",
    [
      "T3-18"
    ]
  ],
  [
    "composed_number",
    "(?:zwei|drei)stellig(?:e|en|er|es)|Zehnerstelle|Einerstelle",
    "(?:two|three)-digit|tens digit|ones digit",
    [
      "T2-12",
      "T3-09",
      "T3-20"
    ]
  ],
  [
    "mirrored_five",
    ".+(?:spiegelbild|gespiegelt|Spiegel).+5.+",
    ".+mirrored.+5.+",
    [
      "T2-15"
    ]
  ],
  [
    "twice_half",
    "doppelt so groß|halb so groß",
    "twice|half as large",
    [
      "T2-09"
    ]
  ],
  [
    "pattern_abab",
    "(?:Muster )?A[-–]B[-–]A[-–]B",
    "A[-–]B[-–]A[-–]B(?: pattern)?",
    [
      "T4-04"
    ]
  ],
  [
    "pattern_aabb",
    "(?:Muster )?A[-–]A[-–]B[-–]B",
    "A[-–]A[-–]B[-–]B(?: pattern)?",
    [
      "T4-07"
    ]
  ],
  [
    "pattern_abcabc",
    "(?:Muster )?A[-–]B[-–]C[-–]A[-–]B[-–]C",
    "A[-–]B[-–]C[-–]A[-–]B[-–]C(?: pattern)?",
    [
      "T4-10"
    ]
  ],
  [
    "ordered_values",
    ".+(?:größer|kleiner|aufsteigend|absteigend).+",
    ".+(?:greater|smaller|increasing|decreasing|ascending|descending).+",
    [
      "T3-02",
      "T4-11",
      "T4-12"
    ]
  ],
  [
    "last_result_digit",
    ".+(?:endet auf|letzte(?:n|r)? Ziffer).+",
    ".+(?:ends in|ends with|last digit).+",
    [
      "T3-16",
      "T4-21"
    ]
  ],
  [
    "product_digit_sum",
    "Quersumme des Produkts",
    "digit sum of the product",
    [
      "T3-19"
    ]
  ],
  [
    "equal_counts",
    ".+(?:genau|gleich|doppelt|dreimal).+",
    ".+(?:exactly|equal|twice|three times).+",
    [
      "T3-04",
      "T4-09",
      "T4-16",
      "T4-22"
    ]
  ],
  [
    "frequency",
    ".+kommt.+vor.*",
    ".+occurs.+times.+",
    [
      "T4-15"
    ]
  ],
  [
    "six_pair_sums",
    ".+(?:Summe|zusammen).+",
    ".+(?:sum|add).+",
    [
      "T4-18"
    ]
  ],
  [
    "position_groups",
    ".+(?:geraden|ungeraden) (?:Positionen|Stellen).+",
    ".+(?:odd|even) positions.+",
    [
      "T4-20"
    ]
  ],
  [
    "right_counting",
    "(?:.+ )?von rechts(?: .+)?",
    "(?:.+ )?from the right(?: .+)?",
    [
      "T5-01"
    ]
  ],
  [
    "outer_code_values",
    ".+(?:Randzahlen|Position|Stelle|erste|letzte).+(?:Extrem|Minimum|Maximum|zwischen|kleinste|größte).+",
    ".+(?:position|end|first|last).+(?:smallest|largest|between).+",
    [
      "T4-CODE-06"
    ]
  ],
  [
    "first_even_last_odd",
    "erste gerade Zahl(?: von links)?|letzte ungerade Zahl(?: von links)?",
    "first even digit(?: from the left)?|last odd digit(?: from the left)?",
    [
      "T5-03",
      "T4-CODE-04"
    ]
  ],
  [
    "two_sums_distance",
    ".+(?:Unterschied|Abstand).+Summe.+",
    ".+(?:difference|distance).+sum.+",
    [
      "T4-19"
    ]
  ],
  [
    "divisibility",
    "ohne Rest durch .+? teilen|ohne Rest .+?teilbar",
    "divisible by .+? without a remainder",
    [
      "T2-11"
    ]
  ],
  [
    "difference",
    "Unterschied|Abstand",
    "difference|distance",
    [
      "T2-03",
      "T2-06",
      "T2-13",
      "T3-08",
      "T3-11",
      "T3-13",
      "T4-05",
      "T4-19",
      "T4-CODE-05"
    ]
  ],
]);
  // DEC02_FULL_VARIANTS: remaining audited operator and occurrence variants.
  Object.assign(data,{
  "derived_pattern": [
    [
      "Erster und dritter ermittelter Wert gleich",
      "Equal first and third derived values"
    ],
    [
      "Betrachte die drei Werte, die du nach dem Hinweis ermittelt hast, in der genannten Reihenfolge. Der erste und dritte müssen gleich sein. Der mittlere muss anders sein. Gemeint sind diese drei ermittelten Werte, nicht die ersten drei Stellen des Codes.",
      "Look at the three values you found from the hint, in the stated order. The first and third must be equal. The middle one must be different. These are the three values you found, not the first three positions of the code."
    ]
  ],
  "equal_distances": [
    [
      "Zwei Abstände sind gleich",
      "Two distances are equal"
    ],
    [
      "Nimm das erste genannte Ziffernpaar. Ziehe den kleineren Wert vom größeren ab. Rechne genauso mit dem zweiten Paar. Die beiden Ergebnisse müssen gleich sein. Verglichen werden also zwei Abstände, nicht der erste Abstand mit einer einzelnen Ziffer.",
      "Take the first pair of digits. Take the smaller value away from the larger. Do the same for the second pair. The two results must be equal. You are comparing two distances, not one distance with a single digit."
    ]
  ],
  "false_hint": [
    [
      "Genau ein Hinweis ist falsch",
      "Exactly one hint is false"
    ],
    [
      "Diese Sonderregel bedeutet: Genau einer der anderen Hinweise stimmt nicht. Die übrigen stimmen. Prüfe, welcher Hinweis sich nicht mit den anderen vereinbaren lässt. Der Spickzettel verrät nicht, welcher es ist.",
      "This special rule means exactly one of the other hints is false. The others are true. Work out which hint cannot fit with the others. The cheat sheet does not reveal which one it is."
    ]
  ]
});
  rules.unshift(...[
  [
    "derived_pattern",
    "denselben ersten und dritten Wert.+mittlere.+abweicht",
    "equal first and third values.+middle|first and third.+middle.+different",
    [
      "T5-03"
    ]
  ],
  [
    "equal_distances",
    ".+(?:Unterschied|Abstand).+(?:Unterschied|Abstand).+",
    ".+(?:difference|distance).+(?:difference|distance).+",
    [
      "T4-05"
    ]
  ],
  [
    "false_hint",
    "Einer der genannten Hinweise ist falsch!?",
    "One of the (?:listed|stated) hints is false!?",
    [
      "T5-04"
    ]
  ],
  [
    "remainder",
    ".+(?:Rest|Division|teilen).+",
    ".+remainder.+",
    [
      "T5-02"
    ]
  ],
  [
    "global_maximum",
    "größte(?:n|r)? (?:Zahl|Ziffer) (?:im gesamten Code|des Codes|im Code)",
    "largest digit in (?:the entire|the whole|the) code",
    [
      "T1-CODE-03",
      "T4-CODE-01"
    ]
  ],
  [
    "global_minimum",
    "kleinste(?:n|r)? (?:Zahl|Ziffer) (?:im gesamten Code|des Codes|im Code)",
    "smallest digit in (?:the entire|the whole|the) code",
    [
      "T1-CODE-03"
    ]
  ],
  [
    "after_first_prime",
    "(?:die Zahl )?unmittelbar nach der ersten Primzahl(?: von links)?|(?:der )?rechte Nachbar der ersten Primzahl|Nachbarzahl unmittelbar nach der ersten Primzahl(?: von links)?",
    "(?:the digit )?immediately after the first prime digit|right neighbou?r of the first prime digit",
    [
      "T3-CODE-01",
      "T3-CODE-04",
      "T4-CODE-02",
      "T4-CODE-05",
      "T5-03"
    ]
  ],
  [
    "before_last_prime",
    "(?:die Zahl )?unmittelbar vor der letzten Primzahl(?: von links)?|(?:der )?linke Nachbar der letzten Primzahl|Nachbarzahl unmittelbar vor der letzten Primzahl(?: von links)?",
    "(?:the digit )?immediately before the last prime digit|left neighbou?r of the last prime digit",
    [
      "T3-CODE-02",
      "T3-CODE-04",
      "T5-03"
    ]
  ],
  [
    "code_even_min",
    "kleinste(?:n|r)? gerade(?:n|r)?(?: (?:Zahl|Ziffer))?",
    "smallest even(?: digits?)?(?: in the code)?",
    [
      "T1-CODE-02",
      "T2-CODE-01",
      "T4-CODE-02",
      "T4-CODE-07"
    ]
  ],
  [
    "number_line",
    "Zahlenstrahl(?:s)?|direkt nebeneinander|direkte Nachbarn",
    "number line|direct neighbou?rs|neighbou?ring digits",
    [
      "T2-08"
    ]
  ],
  [
    "twice_half",
    ".+(?:doppelt|halb).+",
    ".+(?:twice|half).+",
    [
      "T2-09"
    ]
  ]
]);
  data.composite = [['Zusammengesetzte Zahl', 'Composite number'], ['Eine ganze Zahl größer als 1 mit mehr als zwei Teilern. Teiler sind Zahlen, durch die du sie ohne Rest teilen kannst. Sie ist keine Primzahl.', 'A whole number greater than 1 with more than two divisors. Divisors are numbers you can divide it by with nothing left over. It is not a prime number.']];
  Object.assign(data,{"group_totals":[["Zwei Gruppen zusammenzählen und vergleichen","Add two groups and compare"],["Zähle zuerst die Ziffern der ersten genannten Gruppe zusammen. Zähle danach die der zweiten Gruppe zusammen. Vergleiche die beiden fertigen Ergebnisse. Bei „genauso viel“ müssen sie gleich sein.","First add the digits in the first named group. Then add the digits in the second group. Compare the two finished results. “The same amount” means they must be equal."]]});
  rules.unshift(...[["group_totals",".+ergeben zusammen.+",".+sum.+",["T4-02","T4-08","T4-14"]]]);
  // DEC03: examples teach one concept; none are computed from a hint or chest.
  data.fixed_digit_rule = data.prime; // historical term ID, no longer visibly matched
  data.two_distinct_primes = data.prime; // historical term ID, no precomputed sums
  const learningSteps = {
  "prime": [
    [
      "7 lässt sich nur durch 1 und 7 ohne Rest teilen.",
      "7 ÷ 1 = 7 und 7 ÷ 7 = 1.",
      "Auch größere Zahlen können Primzahlen sein, etwa 11 und 13."
    ],
    [
      "7 can be divided only by 1 and 7 without a remainder.",
      "7 ÷ 1 = 7 and 7 ÷ 7 = 1.",
      "Larger numbers can be prime too, such as 11 and 13."
    ]
  ],
  "square": [
    [
      "0 × 0 = 0",
      "1 × 1 = 1",
      "2 × 2 = 4",
      "3 × 3 = 9",
      "4 × 4 = 16",
      "5 × 5 = 25",
      "6 × 6 = 36",
      "7 × 7 = 49",
      "8 × 8 = 64",
      "9 × 9 = 81"
    ],
    [
      "0 × 0 = 0",
      "1 × 1 = 1",
      "2 × 2 = 4",
      "3 × 3 = 9",
      "4 × 4 = 16",
      "5 × 5 = 25",
      "6 × 6 = 36",
      "7 × 7 = 49",
      "8 × 8 = 64",
      "9 × 9 = 81"
    ]
  ],
  "cube": [
    [
      "0 × 0 × 0 = 0",
      "1 × 1 × 1 = 1",
      "2 × 2 × 2 = 8",
      "3 × 3 × 3 = 27",
      "Bei 2: zuerst 2 × 2 = 4, dann 4 × 2 = 8."
    ],
    [
      "0 × 0 × 0 = 0",
      "1 × 1 × 1 = 1",
      "2 × 2 × 2 = 8",
      "3 × 3 × 3 = 27",
      "For 2: first 2 × 2 = 4, then 4 × 2 = 8."
    ]
  ],
  "power_two": [
    [
      "Start: 1",
      "1 × 2 = 2",
      "2 × 2 = 4",
      "4 × 2 = 8",
      "8 × 2 = 16 – so geht es weiter."
    ],
    [
      "Start: 1",
      "1 × 2 = 2",
      "2 × 2 = 4",
      "4 × 2 = 8",
      "8 × 2 = 16 – keep going in the same way."
    ]
  ],
  "fibonacci": [
    [
      "Start: 0 und 1",
      "0 + 1 = 1",
      "1 + 1 = 2",
      "1 + 2 = 3",
      "2 + 3 = 5",
      "3 + 5 = 8",
      "5 + 8 = 13 – immer die letzten beiden zusammenzählen."
    ],
    [
      "Start: 0 and 1",
      "0 + 1 = 1",
      "1 + 1 = 2",
      "1 + 2 = 3",
      "2 + 3 = 5",
      "3 + 5 = 8",
      "5 + 8 = 13 – always add the last two numbers."
    ]
  ],
  "factorial": [
    [
      "Das Zeichen ! bedeutet „Fakultät“.",
      "0! = 1 (für 0 festgelegt)",
      "1! = 1",
      "2! = 2 × 1 = 2",
      "3! = 3 × 2 × 1 = 6",
      "4! = 4 × 3 × 2 × 1 = 24"
    ],
    [
      "The ! sign means “factorial”.",
      "0! = 1 (the rule for 0)",
      "1! = 1",
      "2! = 2 × 1 = 2",
      "3! = 3 × 2 × 1 = 6",
      "4! = 4 × 3 × 2 × 1 = 24"
    ]
  ],
  "triangular": [
    [
      "Start: 0",
      "0 + 1 = 1",
      "1 + 2 = 3",
      "3 + 3 = 6",
      "6 + 4 = 10",
      "Jedes Mal kommt die nächste ganze Zahl dazu."
    ],
    [
      "Start: 0",
      "0 + 1 = 1",
      "1 + 2 = 3",
      "3 + 3 = 6",
      "6 + 4 = 10",
      "Each time, add the next whole number."
    ]
  ],
  "composite": [
    [
      "Bei 6 geht das Teilen ohne Rest so:",
      "6 ÷ 1 = 6; 6 ÷ 2 = 3",
      "6 ÷ 3 = 2; 6 ÷ 6 = 1",
      "Es passen also 1, 2, 3 und 6: mehr als zwei Teiler."
    ],
    [
      "For 6, these divisions leave no remainder:",
      "6 ÷ 1 = 6; 6 ÷ 2 = 3",
      "6 ÷ 3 = 2; 6 ÷ 6 = 1",
      "So 1, 2, 3 and 6 work: more than two divisors."
    ]
  ],
  "even": [
    [
      "6 ÷ 2 = 3, Rest 0.",
      "Du kannst 6 Dinge in zwei gleich große Gruppen aufteilen."
    ],
    [
      "6 ÷ 2 = 3, remainder 0.",
      "You can split 6 things into two equal groups."
    ]
  ],
  "odd": [
    [
      "7 ÷ 2 = 3, Rest 1.",
      "Zwei gleich große Gruppen mit je 3 Dingen; eines bleibt übrig."
    ],
    [
      "7 ÷ 2 = 3, remainder 1.",
      "Two equal groups of 3 things; one is left over."
    ]
  ],
  "parity": [
    [
      "4 und 6 sind beide gerade: gleiche Parität.",
      "4 ist gerade, 7 ungerade: unterschiedliche Parität."
    ],
    [
      "4 and 6 are both even: the same parity.",
      "4 is even and 7 is odd: different parity."
    ]
  ],
  "sum": [
    [
      "3 + 4 = 7",
      "3 Dinge und 4 weitere sind zusammen 7."
    ],
    [
      "3 + 4 = 7",
      "3 things and 4 more make 7 altogether."
    ]
  ],
  "difference": [
    [
      "8 − 3 = 5",
      "Du nimmst von 8 Dingen 3 weg; es bleiben 5."
    ],
    [
      "8 − 3 = 5",
      "Take 3 things away from 8; 5 are left."
    ]
  ],
  "product": [
    [
      "2 × 3 = 6",
      "3 Gruppen mit je 2 Keksen: 2 + 2 + 2 = 6."
    ],
    [
      "2 × 3 = 6",
      "3 groups of 2 cookies: 2 + 2 + 2 = 6."
    ]
  ],
  "quotient": [
    [
      "6 ÷ 3 = 2",
      "Teile 6 Dinge gleichmäßig auf 3 Gruppen auf. Jede Gruppe erhält 2."
    ],
    [
      "6 ÷ 3 = 2",
      "Split 6 things equally into 3 groups. Each group gets 2."
    ]
  ],
  "divisor": [
    [
      "6 ÷ 3 = 2, Rest 0. Deshalb ist 3 ein Teiler von 6."
    ],
    [
      "6 ÷ 3 = 2, remainder 0. So 3 is a divisor of 6."
    ]
  ],
  "divisibility": [
    [
      "8 ÷ 2 = 4, Rest 0: geht ohne Rest.",
      "Durch 0 kannst du nicht teilen."
    ],
    [
      "8 ÷ 2 = 4, remainder 0: nothing is left over.",
      "You cannot divide by 0."
    ]
  ],
  "remainder": [
    [
      "7 Dinge, Gruppen mit je 3:",
      "2 volle Gruppen brauchen 2 × 3 = 6 Dinge.",
      "7 − 6 = 1. Dieses eine Ding ist der Rest."
    ],
    [
      "7 things, with 3 in each group:",
      "2 full groups use 2 × 3 = 6 things.",
      "7 − 6 = 1. That one thing is the remainder."
    ]
  ],
  "digit_sum": [
    [
      "Bei 27: 2 + 7 = 9.",
      "Bei 105: 1 + 0 + 5 = 6."
    ],
    [
      "For 27: 2 + 7 = 9.",
      "For 105: 1 + 0 + 5 = 6."
    ]
  ],
  "average": [
    [
      "Die Zahlen 2, 4 und 6 zusammenzählen: 2 + 4 + 6 = 12.",
      "Es sind 3 Zahlen. Deshalb: 12 ÷ 3 = 4."
    ],
    [
      "Add 2, 4 and 6: 2 + 4 + 6 = 12.",
      "There are 3 numbers, so 12 ÷ 3 = 4."
    ]
  ],
  "median": [
    [
      "Bei 7, 1, 4 zuerst sortieren: 1, 4, 7. Die Mitte ist 4.",
      "Bei 1, 3, 5, 7 gibt es zwei mittlere Zahlen: 3 und 5.",
      "(3 + 5) ÷ 2 = 8 ÷ 2 = 4."
    ],
    [
      "For 7, 1, 4, first put them in order: 1, 4, 7. The middle is 4.",
      "For 1, 3, 5, 7, the two middle numbers are 3 and 5.",
      "(3 + 5) ÷ 2 = 8 ÷ 2 = 4."
    ]
  ],
  "arithmetic_sequence": [
    [
      "2 → 4 → 6: jedes Mal +2.",
      "8 → 5 → 2: jedes Mal −3."
    ],
    [
      "2 → 4 → 6: add 2 each time.",
      "8 → 5 → 2: take away 3 each time."
    ]
  ],
  "triangle_sides": [
    [
      "Bei Seitenlängen 3, 4 und 5: die beiden kleineren sind 3 und 4.",
      "3 + 4 = 7. Weil 7 größer als 5 ist, passen die drei Seiten."
    ],
    [
      "For side lengths 3, 4 and 5, the two smaller ones are 3 and 4.",
      "3 + 4 = 7. Since 7 is greater than 5, these three sides work."
    ]
  ],
  "order_operations": [
    [
      "1 + 2 × 3: zuerst 2 × 3 = 6.",
      "Dann 1 + 6 = 7."
    ],
    [
      "1 + 2 × 3: first 2 × 3 = 6.",
      "Then 1 + 6 = 7."
    ]
  ],
  "parentheses": [
    [
      "(1 + 2) × 3: zuerst 1 + 2 = 3.",
      "Dann 3 × 3 = 9."
    ],
    [
      "(1 + 2) × 3: first 1 + 2 = 3.",
      "Then 3 × 3 = 9."
    ]
  ],
  "addition_identity": [
    [
      "6 + 0 = 6",
      "0 + 6 = 6"
    ],
    [
      "6 + 0 = 6",
      "0 + 6 = 6"
    ]
  ],
  "multiplication_identity": [
    [
      "6 × 1 = 6",
      "1 × 6 = 6"
    ],
    [
      "6 × 1 = 6",
      "1 × 6 = 6"
    ]
  ],
  "place_value": [
    [
      "Bei 27 steht die 2 für 20 und die 7 für 7.",
      "20 + 7 = 27."
    ],
    [
      "In 27, the 2 means 20 and the 7 means 7.",
      "20 + 7 = 27."
    ]
  ],
  "composed_number": [
    [
      "Die Ziffern 2 und 7 hintereinander gelesen ergeben 27.",
      "Die 2 steht für 20: 20 + 7 = 27."
    ],
    [
      "Reading the digits 2 and 7 next to each other gives 27.",
      "The 2 means 20: 20 + 7 = 27."
    ]
  ],
  "last_result_digit": [
    [
      "3 × 8 = 24. Die letzte Ziffer dieses Ergebnisses ist 4."
    ],
    [
      "3 × 8 = 24. The last digit of this result is 4."
    ]
  ],
  "product_digit_sum": [
    [
      "4 × 6 = 24.",
      "Dann die Ziffern von 24 zusammenzählen: 2 + 4 = 6."
    ],
    [
      "4 × 6 = 24.",
      "Then add the digits of 24: 2 + 4 = 6."
    ]
  ],
  "two_sums_distance": [
    [
      "Erste Gruppe: 2 + 3 = 5. Zweite Gruppe: 4 + 5 = 9.",
      "Der Abstand: 9 − 5 = 4."
    ],
    [
      "First group: 2 + 3 = 5. Second group: 4 + 5 = 9.",
      "Their distance: 9 − 5 = 4."
    ]
  ],
  "group_totals": [
    [
      "Erste Gruppe: 2 + 4 = 6. Zweite Gruppe: 1 + 5 = 6.",
      "Beide Gruppen ergeben gleich viel: 6."
    ],
    [
      "First group: 2 + 4 = 6. Second group: 1 + 5 = 6.",
      "Both groups have the same total: 6."
    ]
  ],
  "equal_distances": [
    [
      "8 − 3 = 5 und 7 − 2 = 5.",
      "Die beiden Abstände sind gleich groß."
    ],
    [
      "8 − 3 = 5 and 7 − 2 = 5.",
      "The two distances are equal."
    ]
  ],
  "code_distance": [
    [
      "Feste Beispielwerte: größter Wert 9; zwei andere Werte 6 und 1.",
      "9 − 6 = 3. Daneben: 9 − 1 = 8.",
      "Der Abstand 3 ist kleiner als der Abstand 8."
    ],
    [
      "Fixed example values: largest value 9; two other values 6 and 1.",
      "9 − 6 = 3. Separately: 9 − 1 = 8.",
      "The distance 3 is smaller than the distance 8."
    ]
  ],
  "mirrored_five": [
    [
      "Bei den festen Beispielwerten 3 und 7:",
      "5 − 3 = 2 und 7 − 5 = 2. Beide sind gleich weit von 5 entfernt."
    ],
    [
      "For the fixed example values 3 and 7:",
      "5 − 3 = 2 and 7 − 5 = 2. Both are equally far from 5."
    ]
  ],
  "twice_half": [
    [
      "3 × 2 = 6: 6 ist doppelt so groß wie 3.",
      "6 ÷ 2 = 3: 3 ist halb so groß wie 6."
    ],
    [
      "3 × 2 = 6: 6 is twice as large as 3.",
      "6 ÷ 2 = 3: 3 is half as large as 6."
    ]
  ],
  "frequency": [
    [
      "In 3, 6, 3, 3 steht die 3 dreimal.",
      "Ihre Häufigkeit ist hier 3."
    ],
    [
      "In 3, 6, 3, 3, the value 3 appears three times.",
      "Its frequency here is 3."
    ]
  ],
  "pattern_abab": [
    [
      "2 – 5 – 2 – 5: die erste Zahl wiederholt sich an der dritten Stelle.",
      "Die zweite wiederholt sich an der vierten Stelle."
    ],
    [
      "2 – 5 – 2 – 5: the first number repeats in the third place.",
      "The second repeats in the fourth place."
    ]
  ],
  "pattern_aabb": [
    [
      "2 – 2 – 5 – 5: zwei gleiche Zahlen, dann zwei andere gleiche Zahlen."
    ],
    [
      "2 – 2 – 5 – 5: two equal numbers, then two other equal numbers."
    ]
  ],
  "pattern_abcabc": [
    [
      "2 – 5 – 2 | 2 – 5 – 2",
      "Der Dreierblock 2 – 5 – 2 steht zweimal da."
    ],
    [
      "2 – 5 – 2 | 2 – 5 – 2",
      "The three-number block 2 – 5 – 2 appears twice."
    ]
  ],
  "derived_pattern": [
    [
      "4 – 8 – 4: außen steht beide Male 4, in der Mitte eine andere Zahl."
    ],
    [
      "4 – 8 – 4: both outside numbers are 4, with a different number in the middle."
    ]
  ],
  "six_pair_sums": [
    [
      "Feste sechs Beispielwerte: 1, 2, 3, 4, 5, 6.",
      "1 + 6 = 7; 2 + 5 = 7; 3 + 4 = 7."
    ],
    [
      "Six fixed example values: 1, 2, 3, 4, 5, 6.",
      "1 + 6 = 7; 2 + 5 = 7; 3 + 4 = 7."
    ]
  ],
  "position_groups": [
    [
      "Feste Beispielreihe: 2, 4, 3, 1.",
      "Stellen 1 und 3: 2 + 3 = 5.",
      "Stellen 2 und 4: 4 + 1 = 5."
    ],
    [
      "Fixed example row: 2, 4, 3, 1.",
      "Positions 1 and 3: 2 + 3 = 5.",
      "Positions 2 and 4: 4 + 1 = 5."
    ]
  ],
  "minimum": [
    [
      "Bei 3, 1, 6 ist 1 das Minimum: die kleinste Zahl."
    ],
    [
      "For 3, 1, 6, the minimum is 1: the smallest number."
    ]
  ],
  "maximum": [
    [
      "Bei 3, 1, 6 ist 6 das Maximum: die größte Zahl."
    ],
    [
      "For 3, 1, 6, the maximum is 6: the largest number."
    ]
  ],
  "extrema": [
    [
      "Bei 2, 8, 5 sind 2 und 8 die beiden Extremwerte: die kleinste und die größte Zahl."
    ],
    [
      "For 2, 8, 5, the two extreme values are 2 and 8: the smallest and largest numbers."
    ]
  ],
  "palindrome": [
    [
      "1221 sieht von links und von rechts gelesen gleich aus."
    ],
    [
      "1221 reads the same from the left and from the right."
    ]
  ],
  "strict_order": [
    [
      "2 → 4 → 6: jedes Mal größer.",
      "7 → 5 → 1: jedes Mal kleiner."
    ],
    [
      "2 → 4 → 6: larger each time.",
      "7 → 5 → 1: smaller each time."
    ]
  ],
  "strict_between": [
    [
      "4 liegt strikt zwischen 2 und 7: 2 < 4 < 7.",
      "Das Zeichen < bedeutet „ist kleiner als“."
    ],
    [
      "4 is strictly between 2 and 7: 2 < 4 < 7.",
      "The < sign means “is smaller than”."
    ]
  ],
  "equal_counts": [
    [
      "Zählbeispiel: In 2, 5, 2 steht die 2 zweimal und die 5 einmal."
    ],
    [
      "Counting example: in 2, 5, 2, the value 2 appears twice and 5 appears once."
    ]
  ],
  "first_median": [
    [
      "Feste Beispielreihe: 7, 1, 4, 4.",
      "Sortiert: 1, 4, 4, 7. In der Mitte stehen 4 und 4.",
      "(4 + 4) ÷ 2 = 4.",
      "In der ursprünglichen Reihe steht die erste 4 am dritten Platz."
    ],
    [
      "Fixed example row: 7, 1, 4, 4.",
      "In order: 1, 4, 4, 7. The middle numbers are 4 and 4.",
      "(4 + 4) ÷ 2 = 4.",
      "In the original row, the first 4 is in the third place."
    ]
  ]
};
  const learningAliases = {"fixed_digit_rule":"prime","two_distinct_primes":"prime","global_minimum":"minimum","global_maximum":"maximum","global_extrema":"extrema","ordered_values":"strict_order"};
  const learningFor = (id,language) => {
    const source=learningSteps[learningAliases[id]||id];
    return source ? Object.freeze([...source[language==='de'?0:1]]) : Object.freeze([]);
  };
  const entries = Object.freeze(Object.fromEntries(Object.entries(data).map(([id, [titles, texts]]) => [id, Object.freeze({id,
    de: Object.freeze({title: titles[0], text: texts[0], groups:groupsFor(id,'de'),steps:learningFor(id,'de')}), en: Object.freeze({title: titles[1], text: texts[1], groups:groupsFor(id,'en'),steps:learningFor(id,'en')})})])));
  const compiled = rules.map(([id, de, en, ids]) => ({id, ids, de: new RegExp('(?<![\\p{L}\\p{N}_])(?:' + de + ')(?![\\p{L}\\p{N}_])','giu'), en: new RegExp('(?<![\\p{L}\\p{N}_])(?:' + en + ')(?![\\p{L}\\p{N}_])','giu')}));
  const contextBodies = {
  "order_operations": {
    "T3-17": [
      "Rechne zuerst die Malaufgabe aus. Danach zählst du ihr Ergebnis zur anderen genannten Ziffer dazu oder ziehst es von ihr ab. Bei Minus bleibt die Reihenfolge wichtig: genannte Ziffer minus das Malergebnis.",
      "Work out the times calculation first. Then add its result to the other named digit, or take it away from that digit. With minus, keep the order: named digit minus the result of the times calculation."
    ],
    "T4-23": [
      "„Position“ meint hier jeweils die Ziffer an dieser Stelle, nicht die Stellennummer. Rechne auf beiden Seiten zuerst mal, dann plus. Vergleiche zum Schluss die beiden fertigen Ergebnisse.",
      "“Position” means the digit at that place, not the position number. On each side, work out times first, then plus. Finally compare the two finished results."
    ]
  },
  "parentheses": {
    "T3-18": [
      "Rechne zuerst die beiden Ziffern zusammen oder voneinander ab, die der Hinweis zusammen nennt. Erst danach nimmst du dieses Ergebnis mit der dritten Ziffer mal. Bei Minus musst du die genannte Reihenfolge beibehalten.",
      "First add or take away the two digits that the hint groups together. Only then work out that result times the third digit. With minus, keep the stated order."
    ]
  },
  "parity": {
    "T1-09": [
      "Gerade Ziffern sind 0, 2, 4, 6 und 8, ungerade sind 1, 3, 5, 7 und 9. Vergleiche die Ziffer mit der Nummer ihrer Stelle. „Dieselbe Parität“ heißt beide gerade oder beide ungerade; „andere Parität“ heißt eine gerade und eine ungerade.",
      "Even digits are 0, 2, 4, 6 and 8; odd digits are 1, 3, 5, 7 and 9. Compare the digit with its position number. “The same parity” means both even or both odd; “different parity” means one even and one odd."
    ]
  },
  "equal_counts": {
    "T3-04": [
      "Von den drei genannten Ziffern müssen genau zwei denselben Wert haben. Die dritte muss anders sein.",
      "Exactly two of the three named digits must have the same value. The third must be different."
    ],
    "T4-09": [
      "Unter den genannten Ziffern gibt es genau ein Paar mit demselben Wert. Alle übrigen Werte kommen nur einmal vor und unterscheiden sich vom Paar.",
      "Among the named digits there is exactly one pair with the same value. All other values occur only once and differ from the pair."
    ],
    "T4-16": [
      "Ein Wert kommt zweimal vor, ein anderer ebenfalls zweimal. Die beiden Paare haben unterschiedliche Werte. Alle übrigen Werte kommen jeweils nur einmal vor.",
      "One value appears twice and another value also appears twice. The two pairs have different values. All other values occur only once each."
    ],
    "T4-22": [
      "Ein Wert kommt genau dreimal vor. Alle übrigen Werte kommen jeweils nur einmal vor und unterscheiden sich vom dreifachen Wert.",
      "One value appears exactly three times. All other values appear only once each and differ from the repeated value."
    ]
  },
  "frequency": {
    "T4-15": [
      "Nimm den Ziffernwert an der genannten Stelle. Zähle, wie oft derselbe Wert im gesamten Code steht. Die Ausgangsstelle zählt dabei mit.",
      "Take the digit value at the named position. Count how often that same value appears in the whole code. Include the starting position in the count."
    ]
  },
  "divisibility": {
    "T2-11": [
      "Teile den Wert an der ersten genannten Stelle durch den Wert an der zweiten. Es darf kein Rest übrig bleiben. Durch 0 kannst du nicht teilen.",
      "Divide the value at the first named position by the value at the second. There must be no remainder. You cannot divide by 0."
    ]
  }
};
  const contextEntries = new Map();
  function get(id, language, hintId) {
    const base=language==='de'||language==='en'?entries[id]?.[language]:null;
    if(!base)return null;
    if(typeof hintId!=='string'||!knownIds.has(hintId))return base;
    const cacheKey=id+'|'+language+'|'+hintId;if(contextEntries.has(cacheKey))return contextEntries.get(cacheKey);
    const index=language==='de'?0:1,body=contextBodies[id]?.[hintId]?.[index];
    let groups=groupsFor(id,language,hintId),text=body||base.text;
    if(id==='difference'&&['T2-03','T2-06','T2-13','T3-08','T3-11','T3-13','T4-05','T4-CODE-05'].includes(hintId))text=index===0?'Ziehe den kleineren der beiden Werte vom größeren ab. Das Ergebnis ist ihr Abstand und kann auch 0 sein.':'Take the smaller of the two values away from the larger one. The result is their distance and can also be 0.';
    if(id==='remainder'&&hintId==='T5-02')text=index===0?'Teile die beiden zuerst genannten Werte jeweils durch den dritten. Was nach dem Aufteilen in ganze Gruppen übrig bleibt, ist der Rest. Bei beiden muss gleich viel übrig bleiben. Durch 0 kannst du nicht teilen.':'Divide each of the first two named values by the third. What is left after making whole groups is the remainder. Both must leave the same amount. You cannot divide by 0.';
    if(id==='difference'&&hintId==='T3-13')text=index===0?'Betrachte nur die genannten Stellen. Suche dort den kleinsten und den größten Ziffernwert. Ziehe den kleineren vom größeren ab. Dieses Ergebnis ist ihr Abstand.':'Look only at the named positions. Find the smallest and largest digit values there. Take the smaller away from the larger. The result is their distance.';
        const value=Object.freeze({...base,text,groups});contextEntries.set(cacheKey,value);return value;
  }
  function terms({hintId, text, language} = {}) {
    if (typeof hintId !== 'string' || !knownIds.has(hintId) || typeof text !== 'string' || text.length > 2000 || !['de','en'].includes(language)) return Object.freeze([]);
    const candidates = [];
    for (const rule of compiled) {
      if (rule.ids && !rule.ids.includes(hintId)) continue;
      if (['even','odd'].includes(rule.id) && /^T1-DIGIT-0[2345789]$/.test(hintId)) continue;
      const re = rule[language]; re.lastIndex = 0;
      for (const match of text.matchAll(re)) candidates.push({id: rule.id, start: match.index, end: match.index + match[0].length, label: match[0]});
    }
    candidates.sort((a,b) => a.start-b.start || b.end-a.end || a.id.localeCompare(b.id));
    const result = []; let end = -1;
    for (const match of candidates) if (match.start >= end) { result.push(Object.freeze(match)); end = match.end; }
    return Object.freeze(result);
  }
  return Object.freeze({version: 1, ids: Object.freeze(Object.keys(entries)), hintIds: Object.freeze([...knownIds].sort()), get, terms});
};
