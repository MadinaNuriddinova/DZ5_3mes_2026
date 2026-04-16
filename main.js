// // 1.
// const student = {
//     name: "Ivan",
//     age: 21,
//     skills: ["js", "css"]
//   }
  
//   const {name, age, skills} = student
//   const [skill1, skill2] = skills

//   console.log(name, age)
//   console.log(skill1, skill2)

// function printStudent({name, age}) {
//     console.log(`Student ${name}, age ${age}`)
// }
// printStudent(student)



// // 2

// function sumAndMultiply (first, ...rest) {
//     const sum = rest.reduce((a, b) => a+b, 0)
//     return first*sum
// }
// console.log(sumAndMultiply(1,3,4,5,6))



// // 3
// const arrayFirst = [4, 5, 6]
// const arraySecond = [1, 2]
// const arrayThird = [9, 10]
// const arrayFourth = [3]
// const arrayFiveth = [7, 8]

// const result = [
//     ...arrayFirst,
//     ...arraySecond,
//     ...arrayThird,
//     ...arrayFourth,
//     ...arrayFiveth
// ].sort((a, b) => a-b)

// console.log(result)