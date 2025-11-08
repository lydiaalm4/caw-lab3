//Exercise4:
//01 
//const fs = require('fs');
//const text = process.argv[2];
//fs.writeFileSync('f.txt', text);
//console.log("The file has been saved!");

//02
//const fs = require('fs');
//const filename = process.argv[2];
//const text = process.argv[3];
//fs.writeFileSync(filename, text);
//console.log("The file has been saved!");
 
//03
const fs = require('fs');
const filename = process.argv[2];
const text = process.argv[3];
fs.writeFileSync(filename, text);
console.log("The file has been saved!");
const content = fs.readFileSync(filename, 'utf8');
console.log(content);
