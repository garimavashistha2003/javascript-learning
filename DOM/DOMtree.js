// DOM Tree

const rootnode = document.getRootNode();        //rootnode is document 
// console.log(rootnode);                           //document 


const rootnodeChild = rootnode.childNodes;      //child of rootnode i.e html (1child )
                                               
// console.log(rootnodeChild);                     //NodeList[html]




const htmlElementNode = rootnode.childNodes[0];   //html   

// console.log(htmlElementNode.childNodes);     //child of elements 0 NodeList[ head,text,body ] 





const headElementNode = htmlElementNode.childNodes[0];
console.log(headElementNode);
console.log(headElementNode.childNodes)
console.log(headElementNode.parentNode);
console.log(headElementNode.nextSibling);
console.log(headElementNode.nextElementSibling) //text remove , direct element dega 
console.log(headElementNode.nextSibling.nextSibling);



const textElementNode = htmlElementNode.childNodes[1];
// console.log(textElementNode);

const bodyElementNode = htmlElementNode.childNodes[2];
// console.log(bodyElementNode);



//both are same both gives html element , both refer to the <html> element 
// console.log(document.childNodes[0]);
// console.log(document.documentElement)



//SIBLINGS RELATIONSHIP

