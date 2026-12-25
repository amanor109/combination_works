let names = ['Rinnah','Nicole','Senam','Jude','Collins']

function display(element){
    console.log(element)
}

function uppercase(element){
    return element.toUpperCase()
}

function lowercase(element){
    return element.toLowerCase()
}

function capitalize(element){
    return element.charAt[0].toUpperCase
}

console.log('These are the normal way the names are stored')
names.forEach(display)

let small_names = names.map(lowercase)
console.log('_______________________________________________')
console.log('_______________________________________________')
console.log("These are the small letters")
console.log('________________________________________________')
small_names.forEach(display)

let big_names = names.map(uppercase)

console.log('________________________________________________'
)
console.log('_________________________________________________')
console.log("These are the capital letters")
console.log("____________________________________________________")
big_names.forEach(display)






















































const home_button = document.getElementById("home_btn");
home_button.onclick = function (){
    let leave_stay = window.prompt("Are you sure you want to go back to the home page? (y/n)");
    if (leave_stay === "y") {
        let rate = window.prompt("Rate this experience from 1 to 10");
        rate = +rate;
        if(typeof(rate) === "number" && rate >= 1 && rate <= 10) {
            window.alert("Thank you for your feedback! You will now be redirected to the home page.");
            window.location.href = "index.html";
        }
        else{
            window.alert("Invalid rating! Please enter a number between 1 and 10.");
            
        }
    }
    else if (leave_stay === "n") {
        window.alert("You will stay on the counter page.");
        
    }
    else {
        window.alert("Blind ass mother fucker!");
    }


}
