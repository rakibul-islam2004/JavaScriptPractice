//* Grouping and Aggregating Data

// Scenario: Count every survey and group by response

//? input
const surveyResponses = [
  "A",
  "C",
  "B",
  "A",
  "B",
  "B",
  "C",
  "A",
  "B",
  "D",
  "A",
  "C",
  "B",
  "A",
];

//? Output
// { A: 5, C: 3, B: 5, D: 1 }

//Todo 1. using reduce with initialize value empty object => (obj,ans)
//Todo 2. check ans is exist or not
//Todo 3. if exist obj.ans = obj.ans + 1;
//Todo 4. otherwise obj.ans = 1;
//Todo 5. finally return obj;

const result = surveyResponses.reduce((obj,ans) => {
    // obj[ans]? obj[ans]++ : obj[ans] = 1;
    obj[ans] = (obj[ans] || 0) + 1 ;
    return obj;
},{})
console.log(result)

