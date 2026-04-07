//push
let pu=[10,20,30,40,5];
pu.push(10);
console.log(pu)
//pop
let po=[1,2,3,4,5,6];
po.pop();
console.log(po)
//shift
let s=[4,5,6,7,8,9]
s.shift()
console.log(s)
//unshift
let uns=[9,8,7,6,5,4,3]
uns.unshift(10)
console.log(uns)
//reverse
let re=[10,20,30]
re.reverse()
console.log(re)
//sort
let sor=["m","o","n"]
sor.sort()
console.log(sor)

//splice
let sp=["mon","tue","wed","thur","fri"]
sp.splice(3,1,"sat");
console.log(sp);

//map
let ma=[10,20,30,40,80,60]
let result=ma.map((val,ind,acc)=>val*3)
console.log(result)

//filter
let fil=[40,50,66,70]
let demo=fil.filter((val,ind,acc)=>val<=66)
console.log (demo)

//reduce
let ret=[55,88,90,88,456,7655,35678]
let redu=re.reduce((c,acc)=>c/acc)
console.log(redu)






