// genraate otp
// closure based function to gnrate otp and restrict user
function genrateOtp(){
let flag = true

function childFunc():number | string{
    if(!flag){
        return "u can not create otp"
    }
let val = Math.floor(Math.random()*10000)
flag=false
    setTimeout(() => {
        flag= true
    }, 5000);
    return val
}
return childFunc
}

let func1 = genrateOtp()

console.log(func1())
console.log(func1())
console.log(func1())
console.log(func1())

///loginfunction
function loginfunc(){
    let count:number =0
    function checkPass(pass:string):string{
        if(pass==="admin123"&&count<3){
            return "welcome to world"
        }else{
            if(count>2){
                return "u r blocked"
            }else{
                count++
                return "please enter right pass"
            }
        }
    }
    return checkPass
}
let f1 = loginfunc()
console.log(f1("ad"))


console.log(f1("admin123"))