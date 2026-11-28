const streams=require('fs')

let read=streams.createReadStream('./docs/sample.html',{encoding:'utf8'})
let writes=streams.WriteStream('./docs/write.txt')

// with to string 

// read.on('data',(res)=>{
//     console.log('\n New Line\n')



//     console.log(res.toString())
// })

// without to string converts text 

// read.on(('data'),(out)=>{
//     console.log(out)
// })

// write method 

// read.on(('data'),(out)=>{
//     writes.write('\n summa \n');

//     writes.write(out);

// })

// write method simple syntax
read.pipe(writes)

