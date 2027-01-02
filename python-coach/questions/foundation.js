registerQuestions([
  {
    "name": "Cinema tickets",
    "brief": "A cinema sells tickets for £7. Input the number of tickets. Print the total cost in whole pounds.",
    "code": "tickets = int(input())\ntotal = tickets * 7\nprint(total)",
    "hints": [
      "Which value changes for each booking?",
      "Convert input to an integer.",
      "Multiply the ticket count by 7."
    ],
    "skills": [],
    "id": 0,
    "level": "Foundation",
    "topics": [
      "Sequence",
      "Arithmetic"
    ],
    "cases": [
      {
        "inputs": [
          "4"
        ],
        "output": "28"
      },
      {
        "inputs": [
          "0"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "1"
        ],
        "output": "7"
      },
      {
        "inputs": [
          "12"
        ],
        "output": "84"
      },
      {
        "inputs": [
          "100"
        ],
        "output": "700"
      }
    ]
  },
  {
    "name": "Team total",
    "brief": "Input two integer scores, one per line. Print their sum.",
    "code": "a = int(input())\nb = int(input())\nprint(a + b)",
    "hints": [
      "Read two lines.",
      "Text joined with + may give 83 instead of 11.",
      "Convert both scores to integers before adding."
    ],
    "skills": [],
    "id": 1,
    "level": "Foundation",
    "topics": [
      "Sequence",
      "Arithmetic"
    ],
    "cases": [
      {
        "inputs": [
          "8",
          "3"
        ],
        "output": "11"
      },
      {
        "inputs": [
          "0",
          "0"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "11",
          "0"
        ],
        "output": "11"
      },
      {
        "inputs": [
          "2",
          "17"
        ],
        "output": "19"
      },
      {
        "inputs": [
          "9",
          "9"
        ],
        "output": "18"
      }
    ]
  },
  {
    "name": "Garden fencing",
    "brief": "Input the length and width of a rectangular garden in whole metres. Print the perimeter.",
    "code": "length = int(input())\nwidth = int(input())\nprint(2 * (length + width))",
    "hints": [
      "Count all four sides.",
      "Opposite sides have the same length.",
      "Double the sum of length and width."
    ],
    "skills": [],
    "id": 2,
    "level": "Foundation",
    "topics": [
      "Sequence",
      "Arithmetic"
    ],
    "cases": [
      {
        "inputs": [
          "8",
          "4"
        ],
        "output": "24"
      },
      {
        "inputs": [
          "1",
          "1"
        ],
        "output": "4"
      },
      {
        "inputs": [
          "10",
          "2"
        ],
        "output": "24"
      },
      {
        "inputs": [
          "3",
          "9"
        ],
        "output": "24"
      },
      {
        "inputs": [
          "20",
          "20"
        ],
        "output": "80"
      }
    ]
  },
  {
    "name": "Change due",
    "brief": "Input an amount paid in pence, then a smaller or equal cost in pence. Print the change in pence.",
    "code": "paid = int(input())\ncost = int(input())\nprint(paid - cost)",
    "hints": [
      "Keep both numbers in pence.",
      "Read payment first.",
      "Subtract the cost from the payment."
    ],
    "skills": [],
    "id": 3,
    "level": "Foundation",
    "topics": [
      "Sequence",
      "Arithmetic"
    ],
    "cases": [
      {
        "inputs": [
          "500",
          "320"
        ],
        "output": "180"
      },
      {
        "inputs": [
          "100",
          "100"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "200",
          "199"
        ],
        "output": "1"
      },
      {
        "inputs": [
          "50",
          "0"
        ],
        "output": "50"
      },
      {
        "inputs": [
          "1000",
          "425"
        ],
        "output": "575"
      }
    ]
  },
  {
    "name": "Journey time",
    "brief": "Input hours then additional minutes as integers. Print the total minutes.",
    "code": "hours = int(input())\nminutes = int(input())\nprint(hours * 60 + minutes)",
    "hints": [
      "Which input needs converting?",
      "One hour is 60 minutes.",
      "Multiply hours by 60 before adding minutes."
    ],
    "skills": [],
    "id": 4,
    "level": "Foundation",
    "topics": [
      "Sequence",
      "Conversions"
    ],
    "cases": [
      {
        "inputs": [
          "2",
          "15"
        ],
        "output": "135"
      },
      {
        "inputs": [
          "0",
          "50"
        ],
        "output": "50"
      },
      {
        "inputs": [
          "1",
          "0"
        ],
        "output": "60"
      },
      {
        "inputs": [
          "3",
          "59"
        ],
        "output": "239"
      },
      {
        "inputs": [
          "0",
          "0"
        ],
        "output": "0"
      }
    ]
  },
  {
    "name": "Packed boxes",
    "brief": "Input a number of books. Each full box holds 6. Print the number of full boxes only.",
    "code": "books = int(input())\nprint(books // 6)",
    "hints": [
      "Ignore incomplete boxes.",
      "Division can give a fraction.",
      "Use integer division by 6."
    ],
    "skills": [],
    "id": 5,
    "level": "Foundation",
    "topics": [
      "Sequence",
      "Integer division"
    ],
    "cases": [
      {
        "inputs": [
          "17"
        ],
        "output": "2"
      },
      {
        "inputs": [
          "6"
        ],
        "output": "1"
      },
      {
        "inputs": [
          "5"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "0"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "24"
        ],
        "output": "4"
      }
    ]
  },
  {
    "name": "Spare players",
    "brief": "Input a whole number of players. Teams have 5 players. Print how many players remain after forming complete teams.",
    "code": "players = int(input())\nprint(players % 5)",
    "hints": [
      "You want the remainder.",
      "Try 11 players by hand.",
      "Use the modulo operator with 5."
    ],
    "skills": [],
    "id": 6,
    "level": "Foundation",
    "topics": [
      "Sequence",
      "Modulo"
    ],
    "cases": [
      {
        "inputs": [
          "12"
        ],
        "output": "2"
      },
      {
        "inputs": [
          "5"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "4"
        ],
        "output": "4"
      },
      {
        "inputs": [
          "0"
        ],
        "output": "0"
      },
      {
        "inputs": [
          "24"
        ],
        "output": "4"
      }
    ]
  },
  {
    "name": "Welcome message",
    "brief": "Input a first name. Print Hello followed by one space and the name. Preserve the spelling.",
    "code": "name = input()\nprint('Hello', name)",
    "hints": [
      "Keep the input as text.",
      "Check the capital H.",
      "A comma between print arguments inserts a space."
    ],
    "skills": [],
    "id": 7,
    "level": "Foundation",
    "topics": [
      "Sequence",
      "Strings"
    ],
    "cases": [
      {
        "inputs": [
          "Sam"
        ],
        "output": "Hello Sam"
      },
      {
        "inputs": [
          "Jo"
        ],
        "output": "Hello Jo"
      },
      {
        "inputs": [
          "Mia"
        ],
        "output": "Hello Mia"
      },
      {
        "inputs": [
          "Lea"
        ],
        "output": "Hello Lea"
      },
      {
        "inputs": [
          "Kai"
        ],
        "output": "Hello Kai"
      }
    ]
  },
  {
    "name": "Mean temperature",
    "brief": "Input three whole temperatures. Print the arithmetic mean without rounding.",
    "code": "a = int(input())\nb = int(input())\nc = int(input())\nprint((a + b + c) / 3)",
    "hints": [
      "All readings count equally.",
      "Sum before dividing.",
      "Put brackets around the sum and divide by 3."
    ],
    "skills": [],
    "id": 8,
    "level": "Foundation",
    "topics": [
      "Sequence",
      "Arithmetic"
    ],
    "cases": [
      {
        "inputs": [
          "2",
          "4",
          "6"
        ],
        "output": "4.0"
      },
      {
        "inputs": [
          "0",
          "0",
          "0"
        ],
        "output": "0.0"
      },
      {
        "inputs": [
          "-3",
          "0",
          "3"
        ],
        "output": "0.0"
      },
      {
        "inputs": [
          "1",
          "2",
          "4"
        ],
        "output": "2.3333333333333335"
      },
      {
        "inputs": [
          "4",
          "4",
          "4"
        ],
        "output": "4.0"
      }
    ]
  },
  {
    "name": "Race clock",
    "brief": "Input elapsed seconds as an integer. Print whole minutes, then remaining seconds on a separate line.",
    "code": "time = int(input())\nprint(time // 60)\nprint(time % 60)",
    "hints": [
      "Produce two outputs.",
      "First count whole groups of 60.",
      "Use // then % with 60."
    ],
    "skills": [],
    "id": 9,
    "level": "Foundation",
    "topics": [
      "Sequence",
      "Integer division",
      "Modulo",
      "Conversions"
    ],
    "cases": [
      {
        "inputs": [
          "125"
        ],
        "output": "2\n5"
      },
      {
        "inputs": [
          "60"
        ],
        "output": "1\n0"
      },
      {
        "inputs": [
          "59"
        ],
        "output": "0\n59"
      },
      {
        "inputs": [
          "0"
        ],
        "output": "0\n0"
      },
      {
        "inputs": [
          "3601"
        ],
        "output": "60\n1"
      }
    ]
  }
]);