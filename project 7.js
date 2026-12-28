

const submit_button = document.getElementById("submit")
const create_button = document.getElementById('create')

submit_button.onclick = function (){
    display = document.getElementById('display')
    person = {
        fullname : document.getElementById('fullname').value,
        age : document.getElementById('age').value,
        employed : document.getElementById('employed').value
    }

    if (person.fullname === ''|| person.age === ''){
        window.alert("You need to type a name and an age dummy ")
    }

    else{

        if(person.employed === 'no'){
            display.innerHTML = `Your name is ${person.fullname}, you are ${person.age} years old and you are Unemployed`

        }
        else if (person.employed === 'yes'){
            display.innerHTML = `Your name is ${person.fullname}, you are ${person.age} years old and you are Employed`
        }
    }
}

function Car(make,model,year,color){
    this.make = make,
    this.model = model,
    this.year = year,
    this.color = color
}

create_button.onclick = function(){
    user_name = document.getElementById('user').value
    make = document.getElementById('make').value
    model = document.getElementById('model').value
    year = document.getElementById('year').value
    color = document.getElementById('color').value
    greetings = document.getElementById('greetings')
    car_display = document.getElementById('car_maker_display')
    
    car1 = new Car(make,model,year,color)

    greetings.textContent = `Hello ${user_name}`
    car_display.textContent = `Your car properties are: ${car1.make} ${car1.model} ${car1.year} ${car1.color} `


}

function people(name,age,gender,education){
    this.name = name,
    this.age = age,
    this.gender = gender,
    this.education = education
}

person1 = new people('Amanor',22,'male','university')

car2 = new Car("Dodge",'Charger',2000, 'Silver')
console.log()


class Products{
    constructor (name,price){
        this.name = name,
        this.price = price
    }
    display(){
        console.log(`Product: ${this.name}`)
        console.log(`Price: $${this.price}`)
    }

    calculatetotal(saletax){
        return this.price + (this.price * saletax)
    }
    
}


 class Vehicle{
    machine = true;
    carry_people = true;
    movement = true;

}

class bicycle extends Vehicle{
    constructor (name,brand,year){
        super()
        this.name = name,
        this.brand = brand,
        this.year = year
    }

}

buzanka = new bicycle('Buzanka','BMX',2022);

console.log(buzanka.movement)