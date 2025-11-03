//====== কনসোলে "Hello World" প্রিন্ট করো। ======
console.log("Hello world");

//====== একটা ভ্যারিয়েবল বানাও name নামে, তারপর "Hello, [তোমার নাম]" প্রিন্ট করো। ======
let name = "Akash";
console.log(`Hello, ${name}`);

//====== দুইটা সংখ্যা যোগ, বিয়োগ, গুণ, ভাগ করে রেজাল্ট কনসোলে দেখাও। ======
let a = 5;
let b = 6;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);

//====== ইউজারের কাছ থেকে দুইটা সংখ্যা ইনপুট নিয়ে তাদের যোগফল প্রিন্ট করো। ======
// use promt
// let num1 = parseInt(prompt("Enter your 1st value : "))
// let num2 = parseInt(prompt("Enter your 2nd value : "))

// sum = num1 + num2;

// console.log(typeof(sum));
// console.log(`2 number sum is : ${sum}`);

//use form

let btn= document.querySelector("#btn");

btn.addEventListener("click", (event)=>{
    event.preventDefault();
    let num1 = parseInt(document.querySelector("#num1").value);
    let num2 = parseInt(document.querySelector("#num2").value);
    let output = document.querySelector("#sum_output");
    output.innerHTML=`number 1 and 2 value sum is : ${num1 + num2}`;

})

//====== একটা সংখ্যা জোড় না বিজোড় তা বের করো (even or odd program)। ======
let evenOddInputBtn = document.querySelector("#evenOddInputBtn");
let evenOddFinder = (a)=>{
    return (a%2 == 0) ? `${a} is a even number` : `${a} is a odd number`;
}

evenOddInputBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    let evenOddInput = parseInt(document.querySelector("#evenOddInput").value);
    let evenOddOutput = document.querySelector(".evenOddOutput");
    console.log(evenOddFinder(evenOddInput));
    evenOddOutput.innerHTML = evenOddFinder(evenOddInput)
})


//====== একটা সংখ্যা পজিটিভ, নেগেটিভ না জিরো তা চেক করো। ======

//====== ১ থেকে ১০ পর্যন্ত সব সংখ্যা প্রিন্ট করো। ======

//====== ১ থেকে ২০ পর্যন্ত শুধুমাত্র জোড় সংখ্যা প্রিন্ট করো। ======

//====== ইউজার ইনপুট দেওয়া নাম ৫ বার প্রিন্ট করো for লুপ ব্যবহার করে। ======

//====== ১ থেকে ১০ পর্যন্ত সংখ্যার যোগফল বের করো (sum of 1–10)। ======

//====== ৫ এর নামতা (multiplication table) প্রিন্ট করো। ======

//====== while লুপ দিয়ে countdown প্রিন্ট করো (যেমন ১০ থেকে ১ পর্যন্ত)। ======

//====== তিনটা সংখ্যার মধ্যে সবচেয়ে ছোটটা বের করো। ======

//====== তিনটা সংখ্যার মধ্যে সবচেয়ে বড়টা বের করো। ======

//====== ইউজার ইনপুট বয়স দিলে বলবে সে প্রাপ্তবয়স্ক (১৮ বা তার বেশি) কিনা। ======

//====== একটা সংখ্যা ৩ এবং ৫ উভয় দিয়ে বিভাজ্য কি না চেক করো। ======

//====== ইউজারের ইনপুট নাম যদি "Akash" হয় তাহলে "Welcome back Akash" দেখাও, না হলে "Who are you?" প্রিন্ট করো। ======

//====== ১ থেকে ১০০ পর্যন্ত সব সংখ্যার যোগফল বের করো। ======

//====== ইউজারের দেওয়া নামের দৈর্ঘ্য (length) বের করে কনসোলে দেখাও। ======

//====== ১ থেকে ৫০ পর্যন্ত সব সংখ্যার মধ্যে শুধু যেগুলো ৩ দিয়ে বিভাজ্য সেগুলো প্রিন্ট করো। ======