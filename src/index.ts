// u can write typeescript examples here to learn more

// export type Student = {
//   id: number;
//   name: string;
//   age: number;
//   grade: number;
// };

// export const students: Student[] = [
//   { id: 1, name: "Alice", age: 20, grade: 18 },
//   { id: 2, name: "Bob", age: 22, grade: 15 },
//   { id: 3, name: "Charlie", age: 19, grade: 12 },
//   { id: 4, name: "Emma", age: 21, grade: 19 },
// ];

// export function getPassingStudents(students: Student[]): Student[] {
//   return students.filter((student) => student.grade >= 15);
// }

// export function getStudentNames(students: Student[]): string[] {
//   return students.map((student) => student.name);
// }

// export function getAverageGrade(students: Student[]): number {
//   if (students.length === 0) {
//     return 0;
//   }

//   const total = students.reduce((sum, student) => sum + student.grade, 0);
//   return total / students.length;
// }

// export function getStudentById(
//   students: Student[],
//   id: number,
// ): Student | undefined {
//   return students.find((student) => student.id === id);
// }

// export function getTopStudent(students: Student[]): Student | undefined {
//   return [...students].sort((a, b) => b.grade - a.grade)[0];
// }

// export function getFirstStudent(students: Student[]): Student | undefined {
//   return students[0];
// }

// console.log("Passing students:", getPassingStudents(students));
// console.log("Student names:", getStudentNames(students));
// console.log("Average grade:", getAverageGrade(students));
// console.log("Student with id 3:", getStudentById(students, 3));
// console.log("Top student:", getTopStudent(students));
// console.log("First student:", getFirstStudent(students));

// export function callFunc(
//   func: (first: string, second: string) => string,
//   first: string,
//   second: string,
// ): string {
//   return func(first, second);
// }

// function mul(a: number, b: number): number {
//   return a * b;
// }

// function div(a: number, b: number): number {
//   return a / b;
// }
// function applyFunc(
//   funcs: ((a: number, b: number) => number)[],
//   values: [number, number][],
// ): number[] {
//   const results = [] as number[];
//   for (let i = 0; i < funcs.length; i++) {
//     const func = funcs[i];
//     const args = values[i];
//     if (func && args) {
//       results.push(func(args[0], args[1]));
//     }
//   }
//   return results;
// }

// applyFunc(
//   [mul, div],
//   [
//     [2, 3],
//     [6, 2],
//   ],
// );
