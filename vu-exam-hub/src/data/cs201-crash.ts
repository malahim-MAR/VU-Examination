export const crashMcqs = [
  { q: "int a[5]; — valid indices?", opts: ["1–5", "0–4", "0–5", "1–4"], a: 1, why: "Indexing starts at zero; the last index is size − 1." },
  { q: "int a[5] = {2, 4}; — value of a[3]?", opts: ["4", "Garbage", "0", "2"], a: 2, why: "Remaining elements in a partially initialized integer array are zero-initialized." },
  { q: "int a[] = {3, 6, 9}; — a[1]?", opts: ["3", "6", "9", "1"], a: 1, why: "a[1] is the second element." },
  { q: "Which loop safely visits every element of an array of size n?", opts: ["i = 0; i <= n; ++i", "i = 1; i < n; ++i", "i = 0; i < n; ++i", "i = 1; i <= n; ++i"], a: 2, why: "Visit 0 through n − 1. Accessing a[n] is out of bounds." },
  { q: "int a[2][3]; — total elements?", opts: ["2", "3", "5", "6"], a: 3, why: "Rows × columns = 2 × 3 = 6." },
  { q: 'char name[] = "Ali"; — number of array elements?', opts: ["3", "4", "2", "Depends on int size"], a: 1, why: "Three letters plus the null terminator '\\0'." },
  { q: "An uninitialized local int array contains…", opts: ["Guaranteed zeros", "Guaranteed ones", "Values you must not read before initialization", "Its indices"], a: 2, why: "Do not assume zeros for uninitialized local automatic arrays." },
  { q: "What does ordinary binary search require?", opts: ["Sorted data", "Only positive numbers", "Exactly 10 elements", "An unsorted array"], a: 0, why: "Ordering lets the search correctly discard half the remaining range." },
  { q: "Can a function change elements through an ordinary non-const int a[] parameter?", opts: ["No, it always copies the array", "Yes", "Only element zero", "Only if it returns int"], a: 1, why: "The parameter provides access to the caller's elements. Pass the length separately." },
  { q: "For built-in arrays a and b, how do you copy their elements?", opts: ["a = b;", "a == b;", "Copy each element with a loop", "a += b;"], a: 2, why: "Built-in arrays do not support whole-array assignment." },
  { q: "Which is a function prototype?", opts: ["int square(int);", "square(5);", "return 5;", "int square = 5;"], a: 0, why: "A prototype declares the return type, name and parameter types; the body belongs to the definition." },
  { q: "In square(5), the 5 is a/an…", opts: ["Return type", "Argument", "Function definition", "Local declaration"], a: 1, why: "The call supplies an argument; the definition names a parameter." },
  { q: "void as a function return type means…", opts: ["Returns zero", "Accepts no arguments", "Returns no value", "Cannot print"], a: 2, why: "A void function can take arguments and print, but returns no value." },
  { q: "void f(int x) { x = 9; } int n = 2; f(n); — n becomes?", opts: ["9", "2", "0", "Undefined"], a: 1, why: "Pass by value changes only the function's local copy." },
  { q: "void f(int &x) { x = 9; } int n = 2; f(n); — n becomes?", opts: ["9", "2", "0", "Compilation error"], a: 0, why: "A reference parameter refers to the original variable." },
  { q: "What does return do?", opts: ["Repeats the function", "Ends the current function call", "Always ends the whole program", "Prints a value"], a: 1, why: "It returns control to the caller and may supply a result. It does not print automatically." },
  { q: "A variable declared inside a function is normally visible…", opts: ["Everywhere", "Only in main", "Within its scope in that function", "In every header"], a: 2, why: "Local names are limited to their enclosing scope; a same-named variable elsewhere is separate." },
  { q: "int square(int n) { return n * n; } — square(4)?", opts: ["4", "8", "16", "No result"], a: 2, why: "Substitute n = 4; return 4 × 4 = 16." },
  { q: "A while loop with an initially false condition executes…", opts: ["Once", "Zero times", "Twice", "Forever"], a: 1, why: "while checks before entering; do-while checks after the body." },
  { q: "With integer operands, 17 / 5 and 17 % 5 are…", opts: ["3.4 and 2", "3 and 2", "3 and 3", "2 and 3"], a: 1, why: "Integer division discards the fraction; modulo gives the remainder." },
];

export const crashPrograms = [
  {
    title: "1. Sum from 1 to n", task: "Read n (0–1000) and print 1 + 2 + … + n using while.",
    code: `#include <iostream>
using namespace std;
int main() {
    int n;
    cin >> n; // assume valid input, 0 <= n <= 1000
    int i = 1, sum = 0;
    while (i <= n) {
        sum += i;
        ++i;
    }
    cout << sum;
    return 0;
}`,
    check: "n = 4 → 10; n = 0 → 0. Trace (i, sum) after each body: (2,1), (3,3), (4,6), (5,10).",
    tip: "Initialize sum to 0. Include n with <=. Update i inside the loop.",
  },
  {
    title: "2. Factorial", task: "Read n (0–12) and print n! using while.",
    code: `#include <iostream>
using namespace std;
int main() {
    int n;
    cin >> n; // assume valid input, 0 <= n <= 12
    int i = 1;
    long long factorial = 1;
    while (i <= n) {
        factorial *= i;
        ++i;
    }
    cout << factorial;
    return 0;
}`,
    check: "n = 4 → 24; n = 0 → 1 because the loop is skipped.",
    tip: "A product starts at 1, not 0. The stated range keeps the result representable.",
  },
  {
    title: "3. Sum of digits", task: "Read a non-negative integer (0–1000000). Use while to print the sum of its digits.",
    code: `#include <iostream>
using namespace std;
int main() {
    int n;
    cin >> n; // assume valid input in the stated range
    int sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    cout << sum;
    return 0;
}`,
    check: "n = 472 → 13. (n, sum): (47,2), (4,9), (0,13). n = 0 → 0.",
    tip: "% 10 extracts the last digit; integer / 10 removes it. For digit count, increment count instead; handle input 0 as one digit.",
  },
  {
    title: "4. Array maximum through a function", task: "Write largest using a while loop, then call it for {-4, -2, -9, -3}. Assume n > 0.",
    code: `#include <iostream>
using namespace std;
int largest(const int a[], int n) {
    int best = a[0], i = 1;
    while (i < n) {
        if (a[i] > best) best = a[i];
        ++i;
    }
    return best;
}
int main() {
    int a[] = {-4, -2, -9, -3};
    cout << largest(a, 4);
    return 0;
}`,
    check: "Output: -2. Starting best at 0 would give the wrong result for this all-negative array.",
    tip: "Pass the size separately. Use i < n, return best, and show the function call.",
  },
];

export const crashTraces = [
  { title: "While + accumulator", code: `int i = 1, sum = 0;
while (i <= 3) {
    sum += i;
    cout << sum << " ";
    ++i;
}`, output: "1 3 6", explanation: "Rows (i before, sum after): (1,1), (2,3), (3,6). Final i = 4. Print happens inside the loop, so include all three outputs." },
  { title: "Array indexing", code: `int a[] = {2, 4, 6, 8};
int i = 0;
while (i < 4) {
    cout << a[i] + 1 << " ";
    i += 2;
}`, output: "3 7", explanation: "i takes 0 and 2, accessing 2 and 6. Add 1 only to the printed values; the array itself is unchanged." },
  { title: "Value versus reference", code: `void change(int x, int &y) {
    x += 2;
    y += x;
}
// Inside main:
int a = 3, b = 4;
change(a, b);
cout << a << " " << b;`, output: "3 9", explanation: "Local x becomes 5; y refers to b, so b becomes 4 + 5 = 9. a stays 3." },
  { title: "Function return + array update", code: `int twice(int x) { return x * 2; }
// Inside main:
int a[] = {1, 3, 5};
a[1] = twice(a[0] + a[2]);
cout << a[1] << " " << a[2];`, output: "12 5", explanation: "a[0] + a[2] = 6; twice(6) returns 12. Only a[1] is assigned." },
  { title: "Post-increment and pre-increment", code: `int x = 3;
int a = x++;
int b = ++x;
cout << a << " " << b << " " << x;`, output: "3 5 5", explanation: "a gets the old 3, then x becomes 4. ++x changes x to 5 before assigning b. Each increment is in a separate statement." },
  { title: "While versus do-while", code: `int i = 5;
while (i < 3) { cout << "A"; ++i; }
do { cout << i; ++i; } while (i < 3);
cout << " " << i;`, output: "5 6", explanation: "while runs zero times. do-while prints 5 once, increments i to 6, then fails its condition." },
];
