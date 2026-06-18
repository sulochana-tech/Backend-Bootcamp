//common js
// const filesystem=require('fs');
//ESmodule
// import filesystem from 'fs';
// //Filesystem CRUD operation
const fs= require('fs');
//write
//fs.writeFile(_filename, data,callback)
// fs.writeFile("data.txt","This is day 01 of backend bootcamp",(error)=>{
//     if(error){
//         console.log("error=",error);

//     }
//     else{
//         console.log("data append");
//     }
// });
//copy- source, destination,callback
// fs.copyFile('data.txt','./copy/data-copy.txt',(error)=>{
//     if(error){
//         console.log("error",error);
//     }
//     else{
//         console.log("file copied")
//     }
// })

//appendequire('fs');
//write
//unlink or delete
// fs.unlink('./copy/data-copy.txt',(error)=>{
//     if(error){
//         console.log("error",error);

//     }
//     else{ 
//         console.log("file deleted");

//     }
// })

//rm or rmdir
// fs.rm('./copy/data-copy.txt',(error)=>{
//     if(error){
//         console.log("error",error);
//     }
//     else{
//         console.log("file deleted");
//     }
// });
// 
// fs.rmdir('./copy', {recursive: true},// recursive is used 
//     (error)=>{
//     if(error){
//         console.log("error",error);
//     }
//     else{
//         console.log("folder removed");
//     }
// })

//read
fs.readFile("data.txt",(error, data)=>{
if(error)
{
    console.log("error",error);
}
{
    console.log(data.toString());
}
});