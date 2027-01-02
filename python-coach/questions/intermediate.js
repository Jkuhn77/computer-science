registerQuestions([
  {
    "name": "Above ten",
    "brief": "Input five integers using a loop. Use selection to add only values greater than 10. Print the total.",
    "code": "total = 0\nfor i in range(5):\n    number = int(input())\n    if number > 10:\n        total = total + number\nprint(total)",
    "hints": [
      "Trace a value of exactly 10.",
      "The accumulator starts at zero outside the loop.",
      "Use a strict greater-than test before adding."
    ],
    "skills": [
      "loop",
      "selection"
    ],
    "id": 10,
    "level": "Intermediate",
    "topics": [
      "FOR loops",
      "Selection",
      "Accumulators"
    ],
    "cases": [
      {
        "inputs": [
          "12",
          "15",
          "8",
          "4",
          "20"
        ],
        "output": "47"
      },
      {
        "inputs": [
          "10",
          "10",
          "10",
          "10",
          "10"
        ],
        "output": "0",
        "hint": "Try exactly 10. Should it count towards the total?"
      },
      {
        "inputs": [
          "11",
          "11",
          "11",
          "11",
          "11"
        ],
        "output": "55"
      },
      {
        "inputs": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "-5",
          "10",
          "11",
          "20",
          "0"
        ],
        "output": "31"
      }
    ]
  },
  {
    "name": "Entry age",
    "brief": "Input an integer age. Use selection to print Enter for ages 12 or above and Wait otherwise.",
    "code": "age = int(input())\nif age >= 12:\n    print('Enter')\nelse:\n    print('Wait')",
    "hints": [
      "Consider the minimum age.",
      "12 is included.",
      "Use >= in the condition."
    ],
    "skills": [
      "selection"
    ],
    "id": 11,
    "level": "Intermediate",
    "topics": [
      "Selection"
    ],
    "cases": [
      {
        "inputs": [
          "15"
        ],
        "output": "Enter"
      },
      {
        "inputs": [
          "12"
        ],
        "output": "Enter",
        "hint": "A child aged exactly 12 should be admitted."
      },
      {
        "inputs": [
          "11"
        ],
        "output": "Wait"
      },
      {
        "inputs": [
          "0"
        ],
        "output": "Wait"
      },
      {
        "inputs": [
          "99"
        ],
        "output": "Enter"
      }
    ]
  },
  {
    "name": "Odd or even",
    "brief": "Input an integer. Use selection to print Even or Odd.",
    "code": "n = int(input())\nif n % 2 == 0:\n    print('Even')\nelse:\n    print('Odd')",
    "hints": [
      "Divide into pairs.",
      "An even number has no remainder.",
      "Compare n % 2 with zero."
    ],
    "skills": [
      "selection"
    ],
    "id": 12,
    "level": "Intermediate",
    "topics": [
      "Selection",
      "Modulo"
    ],
    "cases": [
      {
        "inputs": [
          "8"
        ],
        "output": "Even"
      },
      {
        "inputs": [
          "0"
        ],
        "output": "Even"
      },
      {
        "inputs": [
          "1"
        ],
        "output": "Odd"
      },
      {
        "inputs": [
          "-3"
        ],
        "output": "Odd"
      },
      {
        "inputs": [
          "27"
        ],
        "output": "Odd"
      }
    ]
  },
  {
    "name": "Free delivery",
    "brief": "Input a basket total in whole pounds. Delivery costs £4 unless the basket reaches £30. Use selection and print the amount payable.",
    "code": "cost = int(input())\nif cost < 30:\n    cost = cost + 4\nprint(cost)",
    "hints": [
      "Check what happens at £30.",
      "Add the fee only below the threshold.",
      "Use cost < 30."
    ],
    "skills": [
      "selection"
    ],
    "id": 13,
    "level": "Intermediate",
    "topics": [
      "Selection"
    ],
    "cases": [
      {
        "inputs": [
          "16"
        ],
        "output": "20"
      },
      {
        "inputs": [
          "30"
        ],
        "output": "30",
        "hint": "At £30 the order already qualifies for free delivery."
      },
      {
        "inputs": [
          "29"
        ],
        "output": "33"
      },
      {
        "inputs": [
          "31"
        ],
        "output": "31"
      },
      {
        "inputs": [
          "1"
        ],
        "output": "5"
      }
    ]
  },
  {
    "name": "Daily steps",
    "brief": "Input five daily step counts using a loop. Print their sum.",
    "code": "total = 0\nfor day in range(5):\n    total = total + int(input())\nprint(total)",
    "hints": [
      "Start with zero.",
      "Add each input to the running total.",
      "Print once after the loop."
    ],
    "skills": [
      "loop"
    ],
    "id": 14,
    "level": "Intermediate",
    "topics": [
      "FOR loops",
      "Accumulators"
    ],
    "cases": [
      {
        "inputs": [
          "12",
          "15",
          "8",
          "4",
          "20"
        ],
        "output": "59"
      },
      {
        "inputs": [
          "10",
          "10",
          "10",
          "10",
          "10"
        ],
        "output": "50"
      },
      {
        "inputs": [
          "11",
          "11",
          "11",
          "11",
          "11"
        ],
        "output": "55"
      },
      {
        "inputs": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "output": "15"
      },
      {
        "inputs": [
          "0",
          "0",
          "0",
          "0",
          "0"
        ],
        "output": "0"
      }
    ]
  },
  {
    "name": "Pass counter",
    "brief": "Input five integer marks using a loop. Print the number of marks at least 50.",
    "code": "passed = 0\nfor i in range(5):\n    mark = int(input())\n    if mark >= 50:\n        passed = passed + 1\nprint(passed)",
    "hints": [
      "Does exactly 50 count?",
      "Count marks instead of adding marks.",
      "Increment by one when mark >= 50."
    ],
    "skills": [
      "loop"
    ],
    "id": 15,
    "level": "Intermediate",
    "topics": [
      "FOR loops",
      "Selection",
      "Counters"
    ],
    "cases": [
      {
        "inputs": [
          "49",
          "50",
          "51",
          "60",
          "1"
        ],
        "output": "3"
      },
      {
        "inputs": [
          "50",
          "50",
          "50",
          "50",
          "50"
        ],
        "output": "5",
        "hint": "Does exactly 50 count as a pass?"
      },
      {
        "inputs": [
          "0",
          "0",
          "0",
          "0",
          "0"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "99",
          "75",
          "90",
          "90",
          "90"
        ],
        "output": "5"
      },
      {
        "inputs": [
          "12",
          "20",
          "50",
          "21",
          "30"
        ],
        "output": "1"
      }
    ]
  },
  {
    "name": "Times table",
    "brief": "Input a number. Use a loop to print its first five multiples, starting with the number itself, one per line.",
    "code": "n = int(input())\nfor multiplier in range(1, 6):\n    print(n * multiplier)",
    "hints": [
      "Read once before the loop.",
      "Multipliers run from 1 through 5.",
      "The stop value of range is excluded."
    ],
    "skills": [
      "loop"
    ],
    "id": 16,
    "level": "Intermediate",
    "topics": [
      "FOR loops"
    ],
    "cases": [
      {
        "inputs": [
          "3"
        ],
        "output": "3\n6\n9\n12\n15"
      },
      {
        "inputs": [
          "1"
        ],
        "output": "1\n2\n3\n4\n5"
      },
      {
        "inputs": [
          "0"
        ],
        "output": "0\n0\n0\n0\n0"
      },
      {
        "inputs": [
          "12"
        ],
        "output": "12\n24\n36\n48\n60"
      },
      {
        "inputs": [
          "-2"
        ],
        "output": "-2\n-4\n-6\n-8\n-10"
      }
    ]
  },
  {
    "name": "Stop at zero",
    "brief": "Input positive integer donations ending with 0. Use a loop to print the total after the sentinel.",
    "code": "total = 0\namount = int(input())\nwhile amount != 0:\n    total = total + amount\n    amount = int(input())\nprint(total)",
    "hints": [
      "There may be no donations.",
      "Read once before checking the sentinel.",
      "Read again inside the while loop."
    ],
    "skills": [
      "loop"
    ],
    "id": 17,
    "level": "Intermediate",
    "topics": [
      "WHILE loops",
      "Accumulators",
      "Sentinels"
    ],
    "cases": [
      {
        "inputs": [
          "2",
          "8",
          "0"
        ],
        "output": "10"
      },
      {
        "inputs": [
          "0"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "15",
          "0"
        ],
        "output": "15"
      },
      {
        "inputs": [
          "1",
          "1",
          "1",
          "1",
          "0"
        ],
        "output": "4"
      },
      {
        "inputs": [
          "20",
          "5",
          "8",
          "0"
        ],
        "output": "33"
      }
    ]
  },
  {
    "name": "Fastest lap",
    "brief": "Input five positive whole lap times using a loop. Print the smallest time.",
    "code": "best = int(input())\nfor i in range(4):\n    time = int(input())\n    if time < best:\n        best = time\nprint(best)",
    "hints": [
      "Zero cannot win.",
      "Start with the first reading.",
      "Compare the remaining four against the current best."
    ],
    "skills": [
      "loop"
    ],
    "id": 18,
    "level": "Intermediate",
    "topics": [
      "FOR loops",
      "Selection"
    ],
    "cases": [
      {
        "inputs": [
          "12",
          "15",
          "8",
          "4",
          "20"
        ],
        "output": "4"
      },
      {
        "inputs": [
          "10",
          "10",
          "10",
          "10",
          "10"
        ],
        "output": "10"
      },
      {
        "inputs": [
          "11",
          "11",
          "11",
          "11",
          "11"
        ],
        "output": "11"
      },
      {
        "inputs": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "output": "1"
      },
      {
        "inputs": [
          "60",
          "59",
          "55",
          "61",
          "72"
        ],
        "output": "55"
      }
    ]
  },
  {
    "name": "Countdown",
    "brief": "Input a positive integer. Use a loop to print each value down to 1, then Go on a separate line.",
    "code": "n = int(input())\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint('Go')",
    "hints": [
      "Start with the input.",
      "Stop before printing zero.",
      "Subtract one inside the loop."
    ],
    "skills": [
      "loop"
    ],
    "id": 19,
    "level": "Intermediate",
    "topics": [
      "WHILE loops",
      "Counters"
    ],
    "cases": [
      {
        "inputs": [
          "3"
        ],
        "output": "3\n2\n1\nGo"
      },
      {
        "inputs": [
          "1"
        ],
        "output": "1\nGo"
      },
      {
        "inputs": [
          "5"
        ],
        "output": "5\n4\n3\n2\n1\nGo"
      },
      {
        "inputs": [
          "2"
        ],
        "output": "2\n1\nGo"
      },
      {
        "inputs": [
          "10"
        ],
        "output": "10\n9\n8\n7\n6\n5\n4\n3\n2\n1\nGo"
      }
    ]
  }
]);