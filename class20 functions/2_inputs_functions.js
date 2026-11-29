let query = "FInd places near Sushantlok";
console.log("q", query);
let trimmedQuery = query.trim();
console.log("q", trimmedQuery);
let wordsArr = trimmedQuery.split(" ");
console.log("wordsArr", wordsArr);
let outcome = wordsArr.join("+");
console.log("outcome str", outcome);