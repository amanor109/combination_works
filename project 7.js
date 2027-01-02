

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
    constructor(name,brand,year){
        this.name = name,
        this.brand = brand,
        this.year = year

    }

}

class bicycle extends Vehicle{
    constructor (name,brand,year){
        super(name,brand,year)
        
    }

}
class car extends Vehicle{
    constructor (name,brand,year){
        super(name,brand,year)
    }
}
class motorcycle extends Vehicle{
    constructor (name,brand,year){
        super(name,brand,year)
    }   
}


bike1 = new bicycle('Buzanka','BMX',2022);
car1 = new car('Camry','Toyota',2020);
motorcycle1 = new motorcycle('Street Fighter','Honda',2021);

console.log(bike1.brand, bike1.name, bike1.year)
console.log(car1.brand, car1.name, car1.year)
console.log(motorcycle1.brand, motorcycle1.name, motorcycle1.year)


class Animal{
    constructor(name,age,speed){
        this.name = name,
        this.age = age,
        this.speed = speed
    }
    move_speed(){
        console.log(`${this.name} moves at a speed of ${this.speed} km/h`)
    }
    
}

class horse extends Animal{
    constructor(name,age,speed,move_type){
        super(name,age,speed)
        this.move_type = move_type

    }
    
    
    movement(){
        console.log(`This is a ${this.name}, it is a horse and it is ${this.move_type}`)
        super.move_speed()
    }
}

class man extends Animal{
    constructor (name,age,speed,move_type){
        super(name,age,speed)
        this.move_type = move_type
    }
    movement(){
        console.log(`This is a ${this.name}, it is a human and it is ${this.move_type}`)
        super.move_speed()
    }
}

horse = new horse(`Francis`,2,45,'Galloping')
man = new man('Noah',22,13,'Walking')

horse.movement()

man.movement()


const circle_calculate = document.getElementById('circle_calculate')
circle_calculate.onclick = function(){
    given_radius = document.getElementById('radius').value
    circle_display = document.getElementById('circle_display_')
    circle_display_radius = document.getElementById('circle_display_radius')
    circle_display_area = document.getElementById('circle_display_area')
    circle_display_circumference = document.getElementById('circle_display_circumference')
    class Circle{
        constructor (radius){
            this.radius = radius 
        }

        Area (){
            return (Math.PI * Math.pow(this.radius,2)).toFixed(2)
        }
        Circumference(){
            return (2 * Math.PI * this.radius).toFixed(2)
        }
    }
    circle1 = new Circle(given_radius)

    circle_display.textContent = `Results`
    circle_display_radius.textContent = `Radius: ${circle1.radius} units`
    circle_display_area.textContent =   `Area: ${circle1.Area()} units`
    circle_display_circumference.textContent = `Circumference: ${circle1.Circumference()} units`
}

const rectangle_calculate = document.getElementById('rectangle_calculate')
rectangle_calculate.onclick= function(){
    rectangle_display = document.getElementById('rectangle_display_')
    rectangle_display_length = document.getElementById('rectangle_display_length')
    rectangle_display_width = document.getElementById('rectangle_display_width')
    rectangle_display_area = document.getElementById('rectangle_display_area')
    rectangle_display_perimeter = document.getElementById('rectangle_display_perimeter')

    rectangle_length = document.getElementById('length').value
    rectangle_width = document.getElementById('width').value

    
    
    class Rectangle{
        constructor(l,w){
            this.l = l,
            this.w = w
        }
        Area(){
            return (this.l * this.w).toFixed(2)
        }
        Perimeter(){
            return (2*this.l + 2*this.w).toFixed(2)
        }
    }
    
    rectangle1 = new Rectangle(rectangle_length,rectangle_width)
    rectangle_display_length.textContent =`Length: ${rectangle_length} units`
    rectangle_display_width.textContent = `Width: ${rectangle_width} units`
    rectangle_display_area.textContent = `Area: ${rectangle1.Area()} units`
    rectangle_display_perimeter.textContent=`Perimenter: ${rectangle1.Perimeter()} units `
}