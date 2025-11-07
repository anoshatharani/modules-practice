import obj from "./index.js" // ye receive krrha hai
let {greet , add}= obj
console.log(greet);
console.log(add(5+5)); // ye hai default import
import {prac , fullName} from "./index.js"
console.log(prac);
console.log(fullName("anoshahere"));

class admission {
    fill(name, fName, grade, CNIC, email, phone) {
        this.myname = name
        this.fathername = fName
        this.class = grade
        this.cnic = CNIC
        this.mail = email
        this.num = phone


    }
    submit() {
        console.log(this.mynamename + "is submitted form and the details are" + this.fathername + this.class + this.cnic + this.mail + this.num);

    }
    cancle() {
        console.log("formcancelled");

    }
}
let anosha = new admission()
anosha.fill("anosha", "tharani", 12, 4550414389216, "anoshatharani@gmail.com", 3125986878)
anosha.cancle()
anosha.submit()