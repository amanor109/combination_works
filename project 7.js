

const submit_button = document.getElementById("submit")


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