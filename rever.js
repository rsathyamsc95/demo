//let re="hirenexa"

//console.log(re.split("").reverse().join());
//repeated sentence
let sentence="i love javascrits & i love playwright"
let count={}
let a=sentence.toLowerCase().split("");
 a.forEach(b=> {
    count[b]=(count[b]||0)+1
    
});
for(let b in count)
{
 if(count[b]>1)
 {
    console.log(b +"->"+ count[b])

 }
}



