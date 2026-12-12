export interface ExamAnswer {
  question: string;
  answer: string;
  code?: string;
  output?: string;
}

interface TopicPrep {
  remember: string[];
  trap: string;
  questions: ExamAnswer[];
}

/** Original practice, aligned to the six existing three-lecture quizzes. */
export const cs201QuizPrep: TopicPrep[] = [
  {
    remember: ["Before coding: identify inputs, processing and outputs; then write an algorithm.", "Design → implement → test. Use normal, boundary and invalid inputs.", "A logic error can give a wrong answer even when compilation succeeds."],
    trap: "For age >= 18, test 17, 18 and 19. The boundary 18 distinguishes >= from >.",
    questions: [
      { question: "Write an algorithm to find the larger of two numbers.", answer: "Read both inputs, compare them, and output the larger. Equality can use either value. This is pseudocode, not C++.", code: "READ a, b\nIF a >= b THEN\n    PRINT a\nELSE\n    PRINT b\nEND IF", output: "Inputs 7, 4 → 7; inputs 5, 5 → 5." },
      { question: "A program computes average = total * count. Identify and correct the error.", answer: "This is a logic error: an average is total divided by count, provided count is nonzero. For total 20 and count 4, the correct average is 5, not 80." },
    ],
  },
  {
    remember: ["System software supports the computer (operating system); application software performs user tasks (payroll).", "C was developed by Dennis Ritchie at Bell Labs, following earlier languages including B.", "Preprocess → compile → link → load → execute. #include is processed before compilation; linking resolves definitions."],
    trap: "Compilation is not linking, and a successful build does not prove the output is correct.",
    questions: [
      { question: "Write a complete C++ program that prints VU and identify its header.", answer: "<iostream> provides the standard stream declarations. main is the entry function; return 0 indicates successful completion.", code: '#include <iostream>\nint main() {\n    std::cout << "VU";\n    return 0;\n}', output: "VU" },
      { question: "A function is declared and called, but its definition is missing. Which build stage usually fails?", answer: "Linking usually reports an unresolved reference. A declaration lets the compiler check the call; the linker still needs the function definition." },
    ],
  },
  {
    remember: ["int: whole numbers; double: fractions; char: one character in single quotes.", "Identifiers may contain letters, digits and underscores; cannot start with a digit or be a keyword. Names are case-sensitive.", "Integer division discards the fraction: 17 / 5 = 3; remainder: 17 % 5 = 2."],
    trap: "A declaration needs its type and a semicolon. 'A' is a character; \"A\" is a string literal.",
    questions: [
      { question: "Declare a count, a fractional average and a grade with suitable types.", answer: "These are declarations with initialization. Place the statements inside a function such as main.", code: "int count = 5;\ndouble average = 3.4;\nchar grade = 'A';" },
      { question: "What are the quotient and remainder of 23 divided by 4? Give exact expressions.", answer: "Integer division produces 5; the remainder is 3 because 23 = 5 × 4 + 3.", code: "int quotient = 23 / 4;\nint remainder = 23 % 4;" },
    ],
  },
  {
    remember: ["cin >> variable reads; cout << value prints. Include <iostream> and use std:: or a using declaration.", "Multiplication/division precede addition/subtraction; parentheses override precedence.", "Convert an operand before division: static_cast<double>(total) / count. Check count is nonzero."],
    trap: "double average = 17 / 5 stores 3.0, not 3.4: the division happens before conversion.",
    questions: [
      { question: "Write a complete program to read total and count and print their fractional average.", answer: "Convert total before division and handle a zero divisor. Assume valid integer input.", code: '#include <iostream>\nint main() {\n    int total, count;\n    std::cin >> total >> count;\n    if (count != 0) {\n        double average = static_cast<double>(total) / count;\n        std::cout << average;\n    } else {\n        std::cout << "Cannot divide by zero";\n    }\n    return 0;\n}', output: "Input: 17 5 → 3.4" },
      { question: "Evaluate 10 + 6 / 4 and (10 + 6) / 4 using int operands.", answer: "The first is 11: 6 / 4 becomes 1 before addition. The second is 4: parentheses give 16, then 16 / 4 gives 4." },
    ],
  },
  {
    remember: ["= assigns; == compares; != means not equal.", "&& needs both conditions; || needs at least one; ! reverses a truth value.", "Use if/else for alternatives and braces for blocks. else attaches to the nearest unmatched if."],
    trap: "Write x >= 10 && x <= 20, not 10 <= x <= 20. A semicolon immediately after if(condition) creates an empty body.",
    questions: [
      { question: "Write code to print whether an integer is even or odd.", answer: "An integer is even when its remainder on division by 2 is zero. This also works for zero and negative integers.", code: 'int n = 7;\nif (n % 2 == 0) {\n    std::cout << "Even";\n} else {\n    std::cout << "Odd";\n}', output: "Odd" },
      { question: "Write a condition that accepts marks from 0 to 100 inclusive and rejects all others.", answer: "Combine the two inclusive bounds using AND.", code: 'if (marks >= 0 && marks <= 100) {\n    std::cout << "Valid";\n} else {\n    std::cout << "Invalid";\n}' },
    ],
  },
  {
    remember: ["while tests before the body, so it may run zero times.", "Counter loops need initialization, condition and update. Missing the update can cause an infinite loop.", "Start a sum at 0 and a product at 1. Trace the counter and accumulator separately."],
    trap: "i <= 4 includes 4; i < 4 excludes it. After the last body execution, the counter updates before the failed test.",
    questions: [
      { question: "Write a while loop to calculate 5! and state the final counter.", answer: "Multiply 1 × 2 × 3 × 4 × 5. Start the product at 1; after the last update, i is 6.", code: 'int i = 1, product = 1;\nwhile (i <= 5) {\n    product *= i;\n    ++i;\n}\nstd::cout << product << " " << i;', output: "120 6" },
      { question: "Write a while loop to sum the digits of 472.", answer: "% 10 extracts the last digit and integer / 10 removes it. The sum is 2 + 7 + 4.", code: "int n = 472, sum = 0;\nwhile (n > 0) {\n    sum += n % 10;\n    n /= 10;\n}\nstd::cout << sum;", output: "13" },
    ],
  },
  {
    remember: ["do-while tests after the body and executes at least once; its closing condition needs a semicolon.", "for order: initialize once → test → body → update → test again.", "x++ uses the old value then increments; ++x increments before use. Nested loop counts multiply if each inner loop completes."],
    trap: "for (int i = 0; i <= 4; ++i) runs five times, not four.",
    questions: [
      { question: "Write a do-while loop that prints 1 through 3.", answer: "Initialize before the loop and update in the body. Remember the final semicolon.", code: 'int i = 1;\ndo {\n    std::cout << i << " ";\n    ++i;\n} while (i <= 3);', output: "1 2 3 (with a trailing space)" },
      { question: "Find the output when post-increment and pre-increment occur in separate statements.", answer: "a receives the old 4, then x becomes 5. ++x changes x to 6 before assigning b.", code: 'int x = 4;\nint a = x++;\nint b = ++x;\nstd::cout << a << " " << b << " " << x;', output: "4 6 6" },
    ],
  },
  {
    remember: ["switch selects a constant case label using an integral or enumeration value; default handles no match.", "Without break, execution falls through to the following case.", "break exits the nearest loop or switch. continue skips the current loop body's remainder; in for, the update runs next."],
    trap: "break inside a switch inside a loop exits only the switch, not the enclosing loop.",
    questions: [
      { question: "Write a switch that prints Add for choice 1, Subtract for 2, and Invalid otherwise.", answer: "Use a colon after each label and break to prevent fall-through.", code: 'switch (choice) {\n    case 1: std::cout << "Add"; break;\n    case 2: std::cout << "Subtract"; break;\n    default: std::cout << "Invalid";\n}' },
      { question: "What does this loop print when it uses continue and break?", answer: "2 is skipped by continue; reaching 5 exits before printing. The for update still runs after continue.", code: 'for (int i = 1; i <= 5; ++i) {\n    if (i == 2) continue;\n    if (i == 5) break;\n    std::cout << i << " ";\n}', output: "1 3 4 (with a trailing space)" },
    ],
  },
  {
    remember: ["A prototype declares return type, name and parameter types; a definition adds the body.", "Arguments are supplied at the call; parameters receive them in the function.", "return ends a function call and may supply a value. void means no return value, not no parameters."],
    trap: "return does not print. A prototype ends with a semicolon; a definition needs a body.",
    questions: [
      { question: "Write a prototype, call and definition for a function that returns the larger of two integers.", answer: "The prototype makes the function available before its definition. The call supplies two arguments; the definition names two parameters.", code: '#include <iostream>\nint larger(int, int);\nint main() {\n    std::cout << larger(4, 9);\n    return 0;\n}\nint larger(int a, int b) {\n    if (a > b) return a;\n    return b;\n}', output: "9" },
      { question: "Write a void function that prints a square and show its call.", answer: "The function prints the result without returning a value. Define it outside main; place the call inside main.", code: 'void showSquare(int n) {\n    std::cout << n * n;\n}\n// Inside main:\nshowSquare(5);', output: "25" },
    ],
  },
  {
    remember: ["A local name is visible only within its scope. A header can share declarations across source files.", "Pass by value copies an argument; changing the parameter does not change the caller's variable.", "int &x is a reference parameter that aliases the caller's integer; changes affect the original."],
    trap: "A swap using value parameters swaps only copies. To swap originals, use references or pointers.",
    questions: [
      { question: "Write a complete program that swaps two integers using reference parameters.", answer: "The & belongs in the parameter declarations. Call with the variables themselves.", code: '#include <iostream>\nvoid exchange(int &a, int &b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}\nint main() {\n    int x = 3, y = 8;\n    exchange(x, y);\n    std::cout << x << " " << y;\n    return 0;\n}', output: "8 3" },
      { question: "What prints when a nested block declares a variable with the same name?", answer: "The inner x hides the outer x only within the nested block; the outer value is unchanged.", code: 'int x = 2;\n{\n    int x = 7;\n    std::cout << x << " ";\n}\nstd::cout << x;', output: "7 2" },
    ],
  },
  {
    remember: ["int a[5] has valid indices 0–4. Partial initialization fills remaining int elements with zeros.", "Uninitialized local automatic arrays are not guaranteed zeros. Copy built-in arrays element by element.", "Linear search examines values in order; an unsuccessful search can check all n elements."],
    trap: "Use i < n, not i <= n. For an all-negative array, initialize the maximum from a[0], not zero.",
    questions: [
      { question: "Write a linear-search function returning the matching index or -1.", answer: "Pass the size separately. The function returns the first matching index, and -1 only after checking all elements.", code: "int findIndex(const int a[], int n, int target) {\n    for (int i = 0; i < n; ++i) {\n        if (a[i] == target) return i;\n    }\n    return -1;\n}\n// Inside main:\nint a[] = {4, 8, 2};\nstd::cout << findIndex(a, 3, 8);", output: "1" },
      { question: "Write code to find the maximum of {-4, -2, -9}.", answer: "Initialize from the first valid element so negative-only data works. This assumes a nonempty array.", code: "int a[] = {-4, -2, -9};\nint best = a[0];\nfor (int i = 1; i < 3; ++i) {\n    if (a[i] > best) best = a[i];\n}\nstd::cout << best;", output: "-2" },
    ],
  },
  {
    remember: ["char s[] = \"Ali\" has four elements: three letters plus '\\0'.", "Bubble sort compares adjacent elements and swaps out-of-order pairs. Ordinary binary search requires sorted data.", "int a[2][3] has six integers; access a[row][column]. Non-const array parameters can modify caller elements."],
    trap: "A string's character count excludes the terminator, but its required storage includes it.",
    questions: [
      { question: "Write bubble sort for the array {3, 1, 2} in ascending order.", answer: "Each pass moves the largest remaining value to the right. The inner bound keeps j + 1 inside the array.", code: 'int a[] = {3, 1, 2};\nconst int n = 3;\nfor (int pass = 0; pass < n - 1; ++pass) {\n    for (int j = 0; j < n - 1 - pass; ++j) {\n        if (a[j] > a[j + 1]) {\n            int temp = a[j];\n            a[j] = a[j + 1];\n            a[j + 1] = temp;\n        }\n    }\n}\nfor (int i = 0; i < n; ++i) std::cout << a[i] << " ";', output: "1 2 3 (with a trailing space)" },
      { question: "Declare a 2 × 3 matrix and print the element in its second row, third column.", answer: "Indices start at zero, so use a[1][2]. The matrix has six elements.", code: "int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\nstd::cout << a[1][2];", output: "6" },
    ],
  },
  {
    remember: ["Transpose exchanges indices: result[j][i] = original[i][j]. An R × C matrix becomes C × R.", "For an in-place square transpose, swap only one triangle; swapping both undoes the change.", "Reverse row display: rows - 1 down to 0, keeping columns in their normal order. Split larger programs into input, processing and output."],
    trap: "Reversing rows is not transposing. The diagonal stays unchanged in a square transpose.",
    questions: [
      { question: "Write code to transpose a 2 × 3 matrix into a separate array.", answer: "The result needs dimensions 3 × 2. Each source row/column becomes a destination column/row.", code: "int a[2][3] = {{1, 2, 3}, {4, 5, 6}};\nint result[3][2];\nfor (int i = 0; i < 2; ++i) {\n    for (int j = 0; j < 3; ++j) {\n        result[j][i] = a[i][j];\n    }\n}", output: "Result rows: {1, 4}, {2, 5}, {3, 6}." },
      { question: "Write code to display a matrix's rows in reverse order without changing the array.", answer: "Decrement the signed row index; keep the column loop ascending.", code: 'int a[2][2] = {{1, 2}, {3, 4}};\nfor (int i = 1; i >= 0; --i) {\n    for (int j = 0; j < 2; ++j) {\n        std::cout << a[i][j] << " ";\n    }\n    std::cout << "\\n";\n}', output: "3 4\n1 2\n(each row has a trailing space and newline)" },
    ],
  },
  {
    remember: ["A pointer stores an address: int *p = &x. &x obtains the address; *p accesses the object.", "Writing through a valid pointer modifies the pointed-to variable.", "int *p, q declares one pointer and one int. Use int *p, *q for two pointers."],
    trap: "Initialize pointers before dereferencing. Do not dereference null, uninitialized or dangling pointers.",
    questions: [
      { question: "Write a complete program to swap two integers using pointers.", answer: "Pass addresses using & and access the original values using *. Both pointers must refer to valid integers.", code: '#include <iostream>\nvoid exchange(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\nint main() {\n    int x = 3, y = 8;\n    exchange(&x, &y);\n    std::cout << x << " " << y;\n    return 0;\n}', output: "8 3" },
      { question: "Find x after changing a value through its pointer.", answer: "p refers to x, so *p += 5 changes x from 10 to 15.", code: "int x = 10;\nint *p = &x;\n*p += 5;\nstd::cout << x;", output: "15" },
    ],
  },
  {
    remember: ["p[i] is equivalent to *(p + i) for valid array access.", "p + 1 advances one element, or sizeof(*p) bytes. Subtracting pointers in the same array gives an element count.", "A one-past pointer may be formed but not dereferenced. An array name cannot be reassigned like a pointer variable."],
    trap: "Pointer arithmetic scales by the pointed-to type; it does not always move one byte.",
    questions: [
      { question: "Use pointer arithmetic to print every element of {2, 4, 6}.", answer: "The loop stops at the one-past pointer before dereferencing it.", code: 'int a[] = {2, 4, 6};\nfor (int *p = a; p != a + 3; ++p) {\n    std::cout << *p << " ";\n}', output: "2 4 6 (with a trailing space)" },
      { question: "Find the output of pointer subtraction and indexed access.", answer: "q - p counts three elements. p[1] accesses a[2], whose value is 30.", code: 'int a[] = {10, 20, 30, 40, 50};\nint *p = &a[1], *q = &a[4];\nstd::cout << (q - p) << " " << p[1];', output: "3 30" },
    ],
  },
  {
    remember: ["int **pp = &p points to a pointer; **pp reaches the original integer.", "For int a[2][3], a + 1 advances one row of three integers. It is not an int**.", "argc counts command-line arguments including the program name; argv holds strings. app 12 display normally has argc = 3."],
    trap: "Check argc before reading argv[1]. String literals must not be modified; char name[] creates writable storage.",
    questions: [
      { question: "Write a program that prints the first user-supplied command-line argument if present.", answer: "Use the two-parameter main form. argv[0] is the program name; the first supplied argument is argv[1].",
        code: '#include <iostream>\nint main(int argc, char *argv[]) {\n    if (argc > 1) {\n        std::cout << argv[1];\n    } else {\n        std::cout << "No argument";\n    }\n    return 0;\n}', output: "Command: app 12 display → 12" },
      { question: "Change x to 9 using a pointer to a pointer.", answer: "pp points to p, and p points to x. Two dereferences reach x.", code: "int x = 4;\nint *p = &x;\nint **pp = &p;\n**pp = 9;\nstd::cout << x;", output: "9" },
    ],
  },
  {
    remember: ["<cstring>: strlen excludes '\\0'; strcmp returns zero for equality, negative for earlier, positive for later.", "strcpy copies; strcat appends. Destination capacity must include the final null terminator.", "<cctype>: isdigit tests digits, toupper converts case. Cast possibly negative char values to unsigned char. strstr searches; strtok modifies a writable string when tokenizing."],
    trap: "strcmp is not guaranteed to return exactly -1 or 1. == compares pointer addresses when used on decayed character arrays, not their text.",
    questions: [
      { question: "Write a complete program to compare two C-style strings for equality.", answer: "Include <cstring> and compare strcmp's result with zero.", code: '#include <iostream>\n#include <cstring>\nint main() {\n    char first[] = "VU";\n    char second[] = "VU";\n    if (std::strcmp(first, second) == 0) {\n        std::cout << "Equal";\n    } else {\n        std::cout << "Different";\n    }\n    return 0;\n}', output: "Equal" },
      { question: "Copy Hi and append ! into a character array. State its minimum capacity.", answer: "The result has three visible characters plus the terminator, so capacity must be at least 4. Include <cstring>; put these statements inside main.", code: 'char text[4];\nstd::strcpy(text, "Hi");\nstd::strcat(text, "!");\nstd::cout << text;', output: "Hi!" },
    ],
  },
  {
    remember: ["<fstream>: ifstream reads, ofstream writes. Check opening succeeded; files preserve data between runs.", "while (in >> value) processes only successful reads. >> normally skips leading whitespace; get reads one character; getline reads a line.", "Default ofstream normally truncates. ios::app appends every write; ios::ate starts at the end but allows seeking elsewhere."],
    trap: "Do not use while (!in.eof()) as the read condition: EOF is set only after a read tries to go beyond available input.",
    questions: [
      { question: "Write a complete program to sum integers from numbers.txt and handle an open failure.", answer: "Check the stream, read only on successful extraction, then close. Assume the sum fits in int.", code: '#include <iostream>\n#include <fstream>\nint main() {\n    std::ifstream in("numbers.txt");\n    if (!in) {\n        std::cout << "Cannot open file";\n        return 1;\n    }\n    int value, sum = 0;\n    while (in >> value) {\n        sum += value;\n    }\n    in.close();\n    std::cout << sum;\n    return 0;\n}', output: "File contents: 4 7 → 11" },
      { question: "Write a complete program to append Passed to results.txt without removing previous contents.", answer: "Open an ofstream with std::ios::app, check it, write the line and close it.", code: '#include <fstream>\nint main() {\n    std::ofstream out("results.txt", std::ios::app);\n    if (!out) return 1;\n    out << "Passed\\n";\n    out.close();\n    return 0;\n}', output: "Appends a line containing Passed; no console output." },
    ],
  },
];
