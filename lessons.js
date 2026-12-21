// Fixed examples with verified Python 3.12 outputs.
const lessons=[
 {
  "title": "Your first Python check",
  "story": "A page shows 2 RSVPs. The guest list has 3. Let’s see how Python checks whether they match.",
  "code": "expected = 3\nactual = @\nprint(actual == expected)",
  "field": "Page count",
  "ins": [
   "2",
   "3",
   "4"
  ],
  "ex": "One = gives a name to a value. Two signs == ask “are these equal?” print shows the answer. True means yes. False means no.",
  "tryit": "Make the check return True. What would you tell the developer?",
  "hint": "Compare the two numbers. They must be exactly the same.",
  "out": [
   "False",
   "True",
   "False"
  ],
  "choices": [
   "True",
   "False"
  ]
 },
 {
  "title": "Give a number a name",
  "story": "Another guest signs up. Predict the new count.",
  "code": "guests = @\nguests = guests + 1\nprint(guests)",
  "field": "Starting count",
  "ins": [
   "3",
   "0",
   "9"
  ],
  "ex": "Read the right side first. Add 1 to the old number. Store that new number under the same name.",
  "tryit": "Start at zero. Does a first signup work?",
  "hint": "Start with the number on line 1 and add one, just once.",
  "out": [
   "4",
   "1",
   "10"
  ],
  "choices": [
   "10",
   "4",
   "1"
  ]
 },
 {
  "title": "Read text in quotes",
  "story": "An API returns a status. Does it say confirmed?",
  "code": "status = \"@\"\nprint(status == \"confirmed\")",
  "field": "Status",
  "ins": [
   "pending",
   "confirmed",
   "Confirmed"
  ],
  "ex": "Quotes mark text. Python compares these strings character by character. An uppercase C and a lowercase c are different.",
  "tryit": "Try both spellings of confirmed. Should the product care about case?",
  "hint": "Compare every letter, including uppercase letters.",
  "out": [
   "False",
   "True",
   "False"
  ],
  "choices": [
   "True",
   "False"
  ]
 },
 {
  "title": "Check a boundary",
  "story": "The event has room for 5 people. Is there space for one more?",
  "code": "guests = @\nprint(guests < 5)",
  "field": "Guests",
  "ins": [
   "5",
   "4",
   "6"
  ],
  "ex": "The < sign means strictly less than. At exactly 5 guests, the room is full.",
  "tryit": "Find the last count that still has space. What bug would <= introduce?",
  "hint": "At the limit, the room has no free seats.",
  "out": [
   "False",
   "True",
   "False"
  ],
  "choices": [
   "False",
   "True"
  ]
 },
 {
  "title": "Choose between two outcomes",
  "story": "An event accepts the last available seat. Decide which message appears.",
  "code": "seats = @\nif seats > 0:\n    print(\"Book\")\nelse:\n    print(\"Full\")",
  "field": "Seats left",
  "ins": [
   "1",
   "0",
   "2"
  ],
  "ex": "if checks a condition. Python runs the indented line underneath when it is True. Otherwise it runs the line under else.",
  "tryit": "Try zero seats. Explain why only one message appears.",
  "hint": "Read > as “greater than.” Zero is not greater than zero.",
  "out": [
   "Book",
   "Full",
   "Book"
  ],
  "choices": [
   "Full",
   "Book"
  ]
 },
 {
  "title": "Include the exact limit",
  "story": "A build can ship when it passes at least 8 tests.",
  "code": "passed = @\nprint(passed >= 8)",
  "field": "Tests passed",
  "ins": [
   "8",
   "7",
   "9"
  ],
  "ex": "The symbol >= includes the limit. Many bugs hide at exactly the threshold.",
  "tryit": "Check just below and just above the threshold.",
  "hint": "At least 8 includes 8 itself.",
  "out": [
   "True",
   "False",
   "True"
  ],
  "choices": [
   "True",
   "False"
  ]
 },
 {
  "title": "Require both checks",
  "story": "The guest needs a ticket and an available seat.",
  "code": "has_ticket = True\nseats = @\nprint(has_ticket and seats > 0)",
  "field": "Seats left",
  "ins": [
   "0",
   "1",
   "4"
  ],
  "ex": "and returns True here only when both checks are True. A valid ticket cannot create a free seat.",
  "tryit": "Imagine has_ticket is False. Could any number of seats make this pass?",
  "hint": "The ticket check already passes. Inspect the seat count.",
  "out": [
   "False",
   "True",
   "True"
  ],
  "choices": [
   "True",
   "False"
  ]
 },
 {
  "title": "Catch a value outside the range",
  "story": "A valid confidence score is between 0 and 1 inclusive.",
  "code": "score = @\nif score < 0 or score > 1:\n    print(\"Invalid\")\nelse:\n    print(\"Valid\")",
  "field": "Score",
  "ins": [
   "1.1",
   "0",
   "1"
  ],
  "ex": "or needs just one condition to be True. This check catches invalid values on either side of the range.",
  "tryit": "Name one more invalid score and explain which condition catches it.",
  "hint": "A value exactly equal to 0 or 1 is allowed.",
  "out": [
   "Invalid",
   "Valid",
   "Valid"
  ],
  "choices": [
   "Invalid",
   "Valid"
  ]
 },
 {
  "title": "Count items in a list",
  "story": "A list is a row of values. Count the entries, including duplicates.",
  "code": "ids = [@]\nprint(len(ids))",
  "field": "Guest IDs",
  "ins": [
   "12, 7, 12",
   "12, 7",
   "12"
  ],
  "ex": "Square brackets hold a list. len gives its length. Two entries with the same value still occupy two places.",
  "tryit": "Does the length tell you how many different people signed up?",
  "hint": "Count entries, including a repeated ID.",
  "out": [
   "3",
   "2",
   "1"
  ],
  "choices": [
   "3",
   "2",
   "1"
  ]
 },
 {
  "title": "Find one item",
  "story": "A test report contains three response times. Read a particular entry.",
  "code": "times = [15, 40, 90]\nprint(times[@])",
  "field": "Position index",
  "ins": [
   "0",
   "1",
   "2"
  ],
  "ex": "Python starts list positions at zero. Index 0 is the first item. An index of 3 here would cause an IndexError.",
  "tryit": "Pick the second item. Explain why its index is 1.",
  "hint": "Count from zero at the left.",
  "out": [
   "15",
   "40",
   "90"
  ],
  "choices": [
   "40",
   "90",
   "15"
  ]
 },
 {
  "title": "Repeat a check",
  "story": "Read each guest ID in order, one at a time.",
  "code": "ids = [@]\nfor guest in ids:\n    print(guest)",
  "field": "Guest IDs",
  "ins": [
   "12, 7, 12",
   "7, 12",
   "9"
  ],
  "ex": "A for loop gives guest the next value each time around. Only indented lines repeat. Each print makes a new line.",
  "tryit": "Try a repeated ID. Does Python automatically skip it?",
  "hint": "Write one output line for every entry.",
  "out": [
   "12\n7\n12",
   "7\n12",
   "9"
  ],
  "choices": [
   "9",
   "12\n7\n12",
   "7\n12"
  ]
 },
 {
  "title": "Count only failures",
  "story": "A report has several outcomes. Count the failures by hand before running it.",
  "code": "failed = 0\nfor result in [@]:\n    if result == \"F\":\n        failed = failed + 1\nprint(failed)",
  "field": "Test results",
  "ins": [
   "\"P\", \"F\", \"F\"",
   "\"P\", \"P\"",
   "\"F\", \"P\""
  ],
  "ex": "Set the count to zero once. Add 1 only on an F. The last line has no indent, so it runs once after the loop.",
  "tryit": "Trace the value of failed after each entry. Try an all-pass run.",
  "hint": "Ignore every P. Count only the F entries.",
  "out": [
   "2",
   "0",
   "1"
  ],
  "choices": [
   "2",
   "0",
   "1"
  ]
 },
 {
  "title": "Remember an ID",
  "story": "Imagine writing down every guest who already entered the room.",
  "code": "seen = {12, 7}\nprint(@ in seen)",
  "field": "Next ID",
  "ins": [
   "12",
   "9",
   "7"
  ],
  "ex": "A set stores unique values. The word in asks whether a value is already there.",
  "tryit": "Which guest should trigger a duplicate warning?",
  "hint": "Check whether the new number appears inside the braces.",
  "out": [
   "True",
   "False",
   "True"
  ],
  "choices": [
   "False",
   "True"
  ]
 },
 {
  "title": "Build a set",
  "story": "How many different guests signed up?",
  "code": "seen = set()\nfor guest in [@]:\n    seen.add(guest)\nprint(len(seen))",
  "field": "Guest IDs",
  "ins": [
   "12, 7, 12",
   "12, 7, 3",
   "7, 7, 7"
  ],
  "ex": "set() creates an empty set. add remembers an ID. Adding it again does not create a second copy.",
  "tryit": "Compare this result with the length of the original list.",
  "hint": "Count distinct values. Each ID gets one place.",
  "out": [
   "2",
   "3",
   "1"
  ],
  "choices": [
   "1",
   "2",
   "3"
  ]
 },
 {
  "title": "Stop at the first repeat",
  "story": "Catch the first duplicate before adding it to the set.",
  "code": "seen = set()\nfor guest in [@]:\n    if guest in seen:\n        print(guest)\n        break\n    seen.add(guest)",
  "field": "Guest IDs",
  "ins": [
   "12, 7, 12",
   "7, 7, 12",
   "2, 4, 4"
  ],
  "ex": "Read the set before adding the current ID. break ends the loop at the first repeat.",
  "tryit": "Explain what goes wrong if you add the ID before checking it.",
  "hint": "Move left to right until a number appears for a second time.",
  "out": [
   "12",
   "7",
   "4"
  ],
  "choices": [
   "12",
   "7",
   "4"
  ]
 },
 {
  "title": "Package the check",
  "story": "Reuse a duplicate check in more than one test.",
  "code": "def repeated(ids):\n    return len(ids) != len(set(ids))\n\nprint(repeated([@]))",
  "field": "Guest IDs",
  "ins": [
   "12, 7, 12",
   "12, 7",
   "3, 3"
  ],
  "ex": "def names a reusable function. Calling it passes in a list. return hands back the answer. != asks whether the lengths differ.",
  "tryit": "Try the first guided LeetCode example. You already know the idea behind it.",
  "hint": "A repeat makes the set shorter than the list.",
  "out": [
   "True",
   "False",
   "True"
  ],
  "choices": [
   "True",
   "False"
  ]
 },
 {
  "title": "Pass a value into a function",
  "story": "Separate the check from the data you want to test.",
  "code": "def passes(score):\n    return score >= 0.5\n\nprint(passes(@))",
  "field": "Score",
  "ins": [
   "0.5",
   "0.49",
   "1"
  ],
  "ex": "score is a temporary name inside the function. The argument in parentheses supplies the actual value.",
  "tryit": "Name three useful values that test the threshold.",
  "hint": "Replace score with the number on the last line.",
  "out": [
   "True",
   "False",
   "True"
  ],
  "choices": [
   "False",
   "True"
  ]
 },
 {
  "title": "Check a result with assert",
  "story": "Make Python stop when an expected result is wrong.",
  "code": "expected = 3\nactual = @\nassert actual == expected\nprint(\"Passed\")",
  "field": "Reported count",
  "ins": [
   "2",
   "3",
   "0"
  ],
  "ex": "assert stops this example with an AssertionError if the check is False. That failure tells you the test caught a difference.",
  "tryit": "Make the check pass. Then put the bug back and describe what failed.",
  "hint": "When values differ, Python stops before it reaches print.",
  "out": [
   "AssertionError",
   "Passed",
   "AssertionError"
  ],
  "choices": [
   "AssertionError",
   "Passed"
  ]
 },
 {
  "title": "Handle an empty list",
  "story": "A run with no data should report that there is no average.",
  "code": "def average(values):\n    if len(values) == 0:\n        return None\n    return sum(values) / len(values)\n\nprint(average([@]))",
  "field": "Times",
  "ins": [
   "",
   "2, 4",
   "0, 0"
  ],
  "ex": "None means there is no value. Checking for empty input avoids division by zero. A real average of zero still has meaning.",
  "tryit": "Compare an empty list with two zero values.",
  "hint": "For an empty list, return immediately. Otherwise add and divide.",
  "out": [
   "None",
   "3.0",
   "0.0"
  ],
  "choices": [
   "3.0",
   "0.0",
   "None"
  ]
 },
 {
  "title": "Read a failure message",
  "story": "A fixture has two IDs. What happens when the test asks for a third?",
  "code": "ids = [8, 9]\nprint(ids[@])",
  "field": "Index",
  "ins": [
   "2",
   "0",
   "1"
  ],
  "ex": "An IndexError means this position does not exist. Read the error name and failing line, then check the input before changing the code.",
  "tryit": "Repair the failing example by choosing the last valid index.",
  "hint": "A two-item list only has positions 0 and 1.",
  "out": [
   "IndexError",
   "8",
   "9"
  ],
  "choices": [
   "9",
   "IndexError",
   "8"
  ]
 },
 {
  "title": "Look up a field",
  "story": "A response contains named fields. Choose one to inspect.",
  "code": "event = {\"name\": \"Demo\", \"count\": 3}\nprint(event[\"@\"])",
  "field": "Field",
  "ins": [
   "count",
   "name",
   "city"
  ],
  "ex": "A dictionary pairs a key with a value. Looking up an absent key with square brackets raises KeyError.",
  "tryit": "Ask for city. How is that different from an empty city name?",
  "hint": "Look for the exact key on the first line.",
  "out": [
   "3",
   "Demo",
   "KeyError"
  ],
  "choices": [
   "3",
   "Demo",
   "KeyError"
  ]
 },
 {
  "title": "Distinguish zero from missing",
  "story": "A missing RSVP count and zero RSVPs require different messages.",
  "code": "event = {@}\nprint(event.get(\"count\"))",
  "field": "Event fields",
  "ins": [
   "\"count\": 0",
   "\"count\": 2",
   "\"name\": \"Demo\""
  ],
  "ex": "get returns the stored value or None if the key is missing. It keeps a real zero.",
  "tryit": "Explain why replacing every missing value with zero could mislead a customer.",
  "hint": "Only the dictionary without count should produce None.",
  "out": [
   "0",
   "2",
   "None"
  ],
  "choices": [
   "2",
   "None",
   "0"
  ]
 },
 {
  "title": "Read JSON text",
  "story": "A response travels as text. Decode it to get fields you can check.",
  "code": "import json\ntext = '{\"count\": @}'\nevent = json.loads(text)\nprint(event[\"count\"])",
  "field": "JSON value",
  "ins": [
   "null",
   "0",
   "8"
  ],
  "ex": "import makes a library available. json.loads turns JSON text into Python values. JSON null becomes Python None.",
  "tryit": "Compare a null field with an absent key using get and membership.",
  "hint": "Look at the value after count. null becomes None.",
  "out": [
   "None",
   "0",
   "8"
  ],
  "choices": [
   "8",
   "None",
   "0"
  ]
 },
 {
  "title": "Reject misleading types",
  "story": "A response might give you the text \"3\" instead of the number 3.",
  "code": "count = @\nprint(type(count) is int)",
  "field": "Count",
  "ins": [
   "3",
   "\"3\"",
   "True"
  ],
  "ex": "A whole number, text and a yes-or-no value have different types. This exact type check rejects text and booleans.",
  "tryit": "Choose all three inputs. Why might a schema require an integer?",
  "hint": "Only the unquoted whole number is an int here.",
  "out": [
   "True",
   "False",
   "False"
  ],
  "choices": [
   "True",
   "False"
  ]
 },
 {
  "title": "Read rows of text",
  "story": "A log file can be handled one line at a time.",
  "code": "text = \"@\"\nfor line in text.splitlines():\n    print(line.strip())",
  "field": "Log text",
  "ins": [
   "ok\\n fail",
   "pass",
   "fail\\nfail"
  ],
  "ex": "splitlines separates the lines. strip removes extra spaces at the edges. A file can be looped over in the same way.",
  "tryit": "Find the leading space and check whether it survives.",
  "hint": "The \\n inside this string starts another line.",
  "out": [
   "ok\nfail",
   "pass",
   "fail\nfail"
  ],
  "choices": [
   "pass",
   "fail\nfail",
   "ok\nfail"
  ]
 },
 {
  "title": "Handle broken data",
  "story": "A bad line should not stop the whole report.",
  "code": "import json\ntry:\n    row = json.loads('@')\n    print(\"Read\")\nexcept json.JSONDecodeError:\n    print(\"Broken\")",
  "field": "JSON text",
  "ins": [
   "oops",
   "{\"id\": 2}",
   "[]"
  ],
  "ex": "try runs a step that can fail. except handles the named error. Valid JSON can still have the wrong shape for your API.",
  "tryit": "Try the empty list. Does successful parsing guarantee a valid event?",
  "hint": "Text needs quotes to be valid JSON. A list is valid JSON.",
  "out": [
   "Broken",
   "Read",
   "Read"
  ],
  "choices": [
   "Broken",
   "Read"
  ]
 },
 {
  "title": "Skip an invalid row",
  "story": "Ignore missing values but keep zero in the report.",
  "code": "valid = 0\nfor score in [@]:\n    if score is None:\n        continue\n    valid = valid + 1\nprint(valid)",
  "field": "Scores",
  "ins": [
   "None, 0, 1",
   "None, None",
   "0"
  ],
  "ex": "continue skips the rest of the current loop step and goes to the next score.",
  "tryit": "Explain why a zero score should count.",
  "hint": "Only None is skipped.",
  "out": [
   "2",
   "0",
   "1"
  ],
  "choices": [
   "2",
   "0",
   "1"
  ]
 },
 {
  "title": "Combine two checks",
  "story": "Validate an ID before counting unique entries.",
  "code": "seen = set()\nfor key in [@]:\n    key = key.strip()\n    if key:\n        seen.add(key)\nprint(len(seen))",
  "field": "ID strings",
  "ins": [
   "\" A \", \"\", \"A\"",
   "\"A\", \"B\"",
   "\" \", \"\""
  ],
  "ex": "After trimming, an empty string fails the if check. A set remembers each accepted ID once.",
  "tryit": "Explain why trimming after adding to the set gives a different result.",
  "hint": "Remove spaces, skip blanks and count unique strings.",
  "out": [
   "1",
   "2",
   "0"
  ],
  "choices": [
   "2",
   "0",
   "1"
  ]
 },
 {
  "title": "Turn a score into a prediction",
  "story": "A model gives a score. A rule turns that score into a positive or negative prediction.",
  "code": "score = @\nlabel = int(score >= 0.5)\nprint(label)",
  "field": "Score",
  "ins": [
   "0.49",
   "0.5",
   "0.8"
  ],
  "ex": "int converts True to 1 and False to 0. Here 1 means positive. The rule includes exactly 0.5.",
  "tryit": "Check both sides of the threshold and the exact boundary.",
  "hint": "Start with the comparison. Then convert yes to 1 or no to 0.",
  "out": [
   "0",
   "1",
   "1"
  ],
  "choices": [
   "1",
   "0"
  ]
 },
 {
  "title": "Notice a missed positive",
  "story": "The correct answer is positive. Did the model miss it?",
  "code": "actual = 1\nprediction = @\nprint(actual == 1 and prediction == 0)",
  "field": "Prediction",
  "ins": [
   "0",
   "1"
  ],
  "ex": "A false negative is a missed positive. A false positive is a false alarm. Keep the known answer separate from the prediction.",
  "tryit": "What would need to change to create a false alarm?",
  "hint": "Both conditions must be True to signal a miss.",
  "out": [
   "True",
   "False"
  ],
  "choices": [
   "True",
   "False"
  ]
 },
 {
  "title": "Measure recall",
  "story": "There are four real positives. How many did the system find?",
  "code": "found = @\nmissed = 4 - found\nprint(found / (found + missed))",
  "field": "Found",
  "ins": [
   "3",
   "4",
   "0"
  ],
  "ex": "Recall measures how many real positives were found. Precision asks how many positive predictions were right.",
  "tryit": "Can you compute precision with these numbers alone? Name the missing count.",
  "hint": "Divide the number found by four. Precision would also need false alarms.",
  "out": [
   "0.75",
   "1.0",
   "0.0"
  ],
  "choices": [
   "1.0",
   "0.0",
   "0.75"
  ]
 },
 {
  "title": "Avoid double counting",
  "story": "Count a missed prediction only once for each case.",
  "code": "seen = set()\nmissed = 0\nfor key, score in [@]:\n    if key in seen:\n        continue\n    seen.add(key)\n    if score < 0.5:\n        missed += 1\nprint(missed)",
  "field": "Positive cases",
  "ins": [
   "(\"A\", .2), (\"A\", .8)",
   "(\"B\", .5), (\"C\", .4)",
   "(\"A\", .8), (\"A\", .1)"
  ],
  "ex": "Each pair contains an ID and score. The first record wins. += 1 adds one. Here every real answer is positive.",
  "tryit": "Trace the two rows in the opposite order. Explain why the answer can change.",
  "hint": "Ignore later occurrences of the same ID. Count accepted scores below 0.5.",
  "out": [
   "1",
   "1",
   "0"
  ],
  "choices": [
   "1",
   "0"
  ]
 },
 {
  "title": "Check the range first",
  "story": "Keep a bad score out of the report.",
  "code": "def valid(x):\n    return type(x) in (int, float) and 0 <= x <= 1\n\nprint(valid(@))",
  "field": "Score",
  "ins": [
   "True",
   "0.5",
   "1.1"
  ],
  "ex": "This comparison checks both ends of the range. and stops early if the type is wrong. A boolean must be rejected here.",
  "tryit": "Explain what would happen if you only checked the range.",
  "hint": "Check type first and then check both limits.",
  "out": [
   "False",
   "True",
   "False"
  ],
  "choices": [
   "True",
   "False"
  ]
 },
 {
  "title": "Build a small report",
  "story": "A dictionary can hold multiple counters.",
  "code": "report = {\"ok\": 0, \"bad\": 0}\nfor result in [@]:\n    report[result] += 1\nprint(report[\"bad\"])",
  "field": "Rows",
  "ins": [
   "\"ok\", \"bad\", \"bad\"",
   "\"ok\"",
   "\"bad\""
  ],
  "ex": "Each result chooses the matching dictionary key. Increment only that value.",
  "tryit": "What if a row says unknown? State the rule before changing code.",
  "hint": "Follow only the counter named bad.",
  "out": [
   "2",
   "0",
   "1"
  ],
  "choices": [
   "0",
   "1",
   "2"
  ]
 },
 {
  "title": "Test one rule at a time",
  "story": "Check that the first valid score wins.",
  "code": "seen = set()\nfor key, score in [@]:\n    if score is None or key in seen:\n        continue\n    seen.add(key)\nprint(len(seen))",
  "field": "Input rows",
  "ins": [
   "(\"A\", None), (\"A\", .8)",
   "(\"B\", None)",
   "(\"A\", .4), (\"B\", .8)"
  ],
  "ex": "A missing score never reserves the ID. A later valid row may still use that ID.",
  "tryit": "Write one new example where a duplicate and a missing score occur together.",
  "hint": "Skip any missing score before looking at the unique IDs.",
  "out": [
   "1",
   "0",
   "2"
  ],
  "choices": [
   "2",
   "1",
   "0"
  ]
 },
 {
  "title": "Explain a test failure",
  "story": "A teammate accidentally changed >= to >. Find the one input that exposes the bug.",
  "code": "score = @\nexpected = int(score >= 0.5)\nactual = int(score > 0.5)\nprint(actual == expected)",
  "field": "Score",
  "ins": [
   "0.5",
   "0.4",
   "0.6"
  ],
  "ex": "A good regression test fails on the defective version and passes after the fix. Here only the exact boundary distinguishes the two rules.",
  "tryit": "Describe the bug in one sentence. Recreate this check from memory before moving on.",
  "hint": "What changes when the score equals the limit exactly?",
  "out": [
   "False",
   "True",
   "True"
  ],
  "choices": [
   "False",
   "True"
  ]
 }
];
