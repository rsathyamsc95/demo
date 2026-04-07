//1.create an  array of number use map() to return each number multiplied by 3
let arr=[10,20,30,40]
console.log (arr)
let result =arr.map((re,i,acc)=>re*3)
console.log(result)

//2.given an array of number use filter() to get odd numbers
let a=[2,3,5,4,6,7,8,13,56,78]
let fil=a.filter((val,ind,acc)=>val%2)
   console.log(fil)

   //3.Find the sum of all numbers in an array using reduce().
   let reduce=[23,54,654,765,345,2345,78987]
   let re=reduce.reduce((c,a)=>c+a)
   console.log(re)

//4.Convert an array of strings to uppercase using map().
let up=["sathya"]
let upper=up.map((val,ind,acc)=>val.toUpperCase())
console.log(upper)

//5.Given an array of names, use filter() to return names that start with letter "A".
let arrname=["Apple","banana","arrow","America","carrot"]
let filtername=arrname.filter((val,ind,ac)=>val.startsWith("A"))
console.log(filtername)

//6.Find the largest number in an array using reduce()
let larg=[56,5678,9876,56786567]
let la=larg.reduce((c,ac)=>
   {
   return c > ac ? c : ac;
});
console.log(la)

//7.Remove duplicate values from an array using any method.

let ab=[20,30,20,40,50,50,66,66]
let dup=ab.filter((val,ind,ac)=>
{
return ac.indexOf(val)===ind
})
console.log(dup)

//8.Sort an array of numbers in ascending order using sort().
let sort=[76,44,53,42,34,67,89]
let asce=sort.map((val,ind,ac)=>ac.sort())
console.log(asce)
//9.Flatten this array using flat():
//JavaScript
let flat=[1, [2, 3], [4, [5, 6]]]
 let flats=flat.flat(2)
 console.log(flats)

 /* 10.Given an array of objects:
JavaScript
const students = [
  { name: 'John', marks: 80 },
  { name: 'Sara', marks: 45 },
  { name: 'Mike', marks: 60 }
];
Use filter() to get students with marks > 50
Use map() to get only student names*/

const students = [
  { name: 'John', marks: 80 },
  { name: 'Sara', marks: 45 },
  { name: 'Mike', marks: 60 }
];
let ma=students.filter((val,ind,ac)=>val.marks>50)
console.log(ma)
let m=students.map((val,ind,acc)=>val.name)
console.log(m)