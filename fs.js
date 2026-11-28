// // fs =file system

// const { error } = require('console')
const fs = require("fs");

// // console.log(names)

// // mkdir

// if (! fs.existsSync('./document')){

// fs.mkdir('./document',(err)=>{
//     if(err){
//         console.log(err.message)
//         console.log(err)
//     }
//     else{
//         console.log("file created succesfully ")
//     }
// })
// }

// // fs.writeFile('./document/sample.txt',"hello, write function is asynchronous ",(err)=>{
// //     if(err){
// //         console.log(err)
// //     }
// //     else{
// //         console.log("file write successfully")
// //     }
// // })

// if(fs.existsSync('./document/sample.txt')){

// fs.readFile("./document/sample.txt",(err,data)=>{
//     if(err)
//         console.log(err)
//     else
//         console.log(data)
//         console.log(data.toString())
// })}

// delete file
// if (fs.existsSync('./document/sample.txt'))
// fs.unlink('./document/sample.txt',(err)=>{
//     if(err)
//         console.log(err)
//     else
//         console.log("succesfully Deleted")
// })

// folder delete

fs.rmdir("./document", (e) => {
  if (e) console.log(e);
  else console.log("folder is deleted");
});
