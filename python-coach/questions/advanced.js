registerQuestions([
  {
    "name": "Reverse scores",
    "brief": "Read five integers into a list. Print them in reverse input order, one per line.",
    "code": "scores = []\nfor i in range(5):\n    scores.append(int(input()))\nfor i in range(4, -1, -1):\n    print(scores[i])",
    "hints": [
      "Keep every input.",
      "Indices run from 0 to 4.",
      "Count backwards from 4 to 0."
    ],
    "skills": [
      "list"
    ],
    "id": 20,
    "level": "Advanced",
    "topics": [
      "Lists",
      "FOR loops"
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
        "output": "20\n4\n8\n15\n12"
      },
      {
        "inputs": [
          "10",
          "10",
          "10",
          "10",
          "10"
        ],
        "output": "10\n10\n10\n10\n10"
      },
      {
        "inputs": [
          "11",
          "11",
          "11",
          "11",
          "11"
        ],
        "output": "11\n11\n11\n11\n11"
      },
      {
        "inputs": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "output": "5\n4\n3\n2\n1"
      },
      {
        "inputs": [
          "-5",
          "10",
          "11",
          "20",
          "0"
        ],
        "output": "0\n20\n11\n10\n-5"
      }
    ]
  },
  {
    "name": "Valid mark",
    "brief": "Use a loop to reject integer marks outside 0 to 100 inclusive. Print the first valid mark only.",
    "code": "mark = int(input())\nwhile mark < 0 or mark > 100:\n    mark = int(input())\nprint(mark)",
    "hints": [
      "Either boundary can be broken.",
      "Zero and 100 are valid.",
      "Repeat while below 0 OR above 100."
    ],
    "skills": [
      "loop"
    ],
    "id": 21,
    "level": "Advanced",
    "topics": [
      "Validation",
      "WHILE loops"
    ],
    "cases": [
      {
        "inputs": [
          "-1",
          "120",
          "60"
        ],
        "output": "60"
      },
      {
        "inputs": [
          "0"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "100"
        ],
        "output": "100"
      },
      {
        "inputs": [
          "101",
          "99"
        ],
        "output": "99"
      },
      {
        "inputs": [
          "-2",
          "-1",
          "0"
        ],
        "output": "0"
      }
    ]
  },
  {
    "name": "Find a seat",
    "brief": "Read five integer seat IDs into a list, then a target ID. Print the first matching zero-based index or -1 if absent.",
    "code": "seats = []\nfor i in range(5):\n    seats.append(int(input()))\ntarget = int(input())\nresult = -1\nfor i in range(5):\n    if seats[i] == target:\n        result = i\n        break\nprint(result)",
    "hints": [
      "Track position, not just value.",
      "Start with -1 for no match.",
      "Stop at the first match."
    ],
    "skills": [
      "list"
    ],
    "id": 22,
    "level": "Advanced",
    "topics": [
      "Lists",
      "Searching",
      "FOR loops"
    ],
    "cases": [
      {
        "inputs": [
          "12",
          "15",
          "8",
          "4",
          "20",
          "8"
        ],
        "output": "2"
      },
      {
        "inputs": [
          "10",
          "10",
          "10",
          "10",
          "10",
          "10"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "11",
          "11",
          "11",
          "11",
          "11",
          "4"
        ],
        "output": "-1"
      },
      {
        "inputs": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "5"
        ],
        "output": "4"
      },
      {
        "inputs": [
          "-5",
          "10",
          "11",
          "20",
          "0",
          "-5"
        ],
        "output": "0"
      }
    ]
  },
  {
    "name": "Above average",
    "brief": "Store five integers in a list. Print how many exceed their own mean.",
    "code": "values = []\nfor i in range(5):\n    values.append(int(input()))\nmean = sum(values) / 5\ncount = 0\nfor value in values:\n    if value > mean:\n        count = count + 1\nprint(count)",
    "hints": [
      "You need all values first.",
      "Find the mean before counting.",
      "Make a second pass with a strict comparison."
    ],
    "skills": [
      "list"
    ],
    "id": 23,
    "level": "Advanced",
    "topics": [
      "Lists",
      "Counters",
      "FOR loops"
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
        "output": "3"
      },
      {
        "inputs": [
          "10",
          "10",
          "10",
          "10",
          "10"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "11",
          "11",
          "11",
          "11",
          "11"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "output": "2"
      },
      {
        "inputs": [
          "-5",
          "10",
          "11",
          "20",
          "0"
        ],
        "output": "3"
      }
    ]
  },
  {
    "name": "Unique votes",
    "brief": "Read five integer votes. Use a list to store each distinct value once. Print the number of distinct values.",
    "code": "unique = []\nfor i in range(5):\n    vote = int(input())\n    if vote not in unique:\n        unique.append(vote)\nprint(len(unique))",
    "hints": [
      "Repeated votes only count once.",
      "Check membership before appending.",
      "Print the length of the list."
    ],
    "skills": [
      "list"
    ],
    "id": 24,
    "level": "Advanced",
    "topics": [
      "Lists",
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
        "output": "5"
      },
      {
        "inputs": [
          "10",
          "10",
          "10",
          "10",
          "10"
        ],
        "output": "1"
      },
      {
        "inputs": [
          "11",
          "11",
          "11",
          "11",
          "11"
        ],
        "output": "1"
      },
      {
        "inputs": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "output": "5"
      },
      {
        "inputs": [
          "2",
          "3",
          "2",
          "4",
          "3"
        ],
        "output": "3"
      }
    ]
  },
  {
    "name": "Seating plan",
    "brief": "Input rows then columns. Use nested loops to print a rectangle of * characters, one row per line with no spaces.",
    "code": "rows = int(input())\ncols = int(input())\nfor r in range(rows):\n    line = ''\n    for c in range(cols):\n        line = line + '*'\n    print(line)",
    "hints": [
      "One loop controls rows.",
      "Reset the string at each new row.",
      "Append a star for each column."
    ],
    "skills": [
      "nested"
    ],
    "id": 25,
    "level": "Advanced",
    "topics": [
      "Nested loops",
      "Strings",
      "FOR loops"
    ],
    "cases": [
      {
        "inputs": [
          "2",
          "3"
        ],
        "output": "***\n***"
      },
      {
        "inputs": [
          "1",
          "1"
        ],
        "output": "*"
      },
      {
        "inputs": [
          "3",
          "1"
        ],
        "output": "*\n*\n*"
      },
      {
        "inputs": [
          "1",
          "5"
        ],
        "output": "*****"
      },
      {
        "inputs": [
          "4",
          "4"
        ],
        "output": "****\n****\n****\n****"
      }
    ]
  },
  {
    "name": "House points",
    "brief": "There are two houses with three integer scores each. Read all six, house by house. Use nested loops and print each house total on its own line.",
    "code": "for house in range(2):\n    total = 0\n    for event in range(3):\n        total = total + int(input())\n    print(total)",
    "hints": [
      "Treat each house separately.",
      "Reset the accumulator for each house.",
      "Print after each inner loop."
    ],
    "skills": [
      "nested"
    ],
    "id": 26,
    "level": "Advanced",
    "topics": [
      "Nested loops",
      "Accumulators",
      "FOR loops"
    ],
    "cases": [
      {
        "inputs": [
          "12",
          "15",
          "8",
          "4",
          "20",
          "0"
        ],
        "output": "35\n24"
      },
      {
        "inputs": [
          "10",
          "10",
          "10",
          "10",
          "10",
          "0"
        ],
        "output": "30\n20"
      },
      {
        "inputs": [
          "11",
          "11",
          "11",
          "11",
          "11",
          "0"
        ],
        "output": "33\n22"
      },
      {
        "inputs": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "0"
        ],
        "output": "6\n9"
      },
      {
        "inputs": [
          "-5",
          "10",
          "11",
          "20",
          "0",
          "0"
        ],
        "output": "16\n20"
      }
    ]
  },
  {
    "name": "Area function",
    "brief": "Define and call a function that returns rectangle area. Input integer width then height. Print the returned area.",
    "code": "def area(w, h):\n    return w * h\n\nwidth = int(input())\nheight = int(input())\nprint(area(width, height))",
    "hints": [
      "Separate calculation from output.",
      "Pass both values as parameters.",
      "Return the product and print the call."
    ],
    "skills": [
      "function"
    ],
    "id": 27,
    "level": "Advanced",
    "topics": [
      "Functions",
      "Arithmetic"
    ],
    "cases": [
      {
        "inputs": [
          "3",
          "5"
        ],
        "output": "15"
      },
      {
        "inputs": [
          "1",
          "1"
        ],
        "output": "1"
      },
      {
        "inputs": [
          "20",
          "4"
        ],
        "output": "80"
      },
      {
        "inputs": [
          "8",
          "9"
        ],
        "output": "72"
      },
      {
        "inputs": [
          "2",
          "2"
        ],
        "output": "4"
      }
    ]
  },
  {
    "name": "Taxi fare",
    "brief": "Define and call a function returning the fare in pounds for a positive whole number of kilometres. The first 3 km cost £6 in total, then £2 per extra km. Input distance and print the fare.",
    "code": "def fare(km):\n    if km <= 3:\n        return 6\n    return 6 + (km - 3) * 2\n\nprint(fare(int(input())))",
    "hints": [
      "Check exactly 3 km.",
      "Only the excess costs extra.",
      "Subtract 3 before multiplying by 2."
    ],
    "skills": [
      "function"
    ],
    "id": 28,
    "level": "Advanced",
    "topics": [
      "Functions",
      "Selection"
    ],
    "cases": [
      {
        "inputs": [
          "6"
        ],
        "output": "12"
      },
      {
        "inputs": [
          "3"
        ],
        "output": "6"
      },
      {
        "inputs": [
          "1"
        ],
        "output": "6"
      },
      {
        "inputs": [
          "4"
        ],
        "output": "8"
      },
      {
        "inputs": [
          "12"
        ],
        "output": "24"
      }
    ]
  },
  {
    "name": "Class report",
    "brief": "Use a loop and a function that returns a value. Input five marks. Print the mean, then the number scoring at least 50 on a separate line.",
    "code": "def passed(mark):\n    return mark >= 50\n\ntotal = 0\ncount = 0\nfor i in range(5):\n    mark = int(input())\n    total = total + mark\n    if passed(mark):\n        count = count + 1\nprint(total / 5)\nprint(count)",
    "hints": [
      "You need both an accumulator and a counter.",
      "Use the function to check one mark.",
      "Remember to count 50 and print the mean first."
    ],
    "skills": [
      "loop",
      "function"
    ],
    "id": 29,
    "level": "Advanced",
    "topics": [
      "Functions",
      "Counters",
      "Accumulators",
      "FOR loops"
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
        "output": "42.2\n3"
      },
      {
        "inputs": [
          "50",
          "50",
          "50",
          "50",
          "50"
        ],
        "output": "50.0\n5",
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
        "output": "0.0\n0"
      },
      {
        "inputs": [
          "99",
          "75",
          "90",
          "90",
          "90"
        ],
        "output": "88.8\n5"
      },
      {
        "inputs": [
          "12",
          "20",
          "50",
          "21",
          "30"
        ],
        "output": "26.6\n1"
      }
    ]
  }
]);