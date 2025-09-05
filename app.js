// yahan error arha h q k value var k zariye declared ki chuki h isliye let ki wja se work nhi krega
var a = 45
var b = 45
// let a=45
console.log(a)

// yha bhi same masla h isliye yeh bh console me nhi chlega
// let c = 45
// var b = 45
// var c = 40
// console.log(a)

// yaha functio  k ander function bnaaya h parent or child k relation jese ab child ko osi k function k bd mtlb k parent k block of code me hi call kr sakte hain to hi woh chlega warna nhi chlega
function store (){
  let a = "hello"
  console.log(a)
  function stad() {
    console.log("world")
  }
  stad()
}
 store()

// yaha yeh chl jyega q k var global scope h
 var a = "hello"
 function abc(){
  console.log(a)
 }
 abc()

// yeh nhi chal raha h q k let global scope nhi
  let x = "hello"
 function abc(){
  console.log(x)
 }
 abc()
