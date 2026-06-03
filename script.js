function calculate() { 
    var income = document.getElementById("income").value;
    var rent = document.getElementById("rent").value;
    var food = document.getElementById("food").value;
    var transport = document.getElementById("transport").value;
    var other = document.getElementById("other").value;
    
    var totalExpenses = Number(rent) + Number(food) + Number(transport) + Number(other);
    
    var saving = Number(income) - totalExpenses;
    
    document.getElementById("totalExpenses").innerHTML = totalExpenses;
    document.getElementById("savings").innerHTML = saving;

}

function clearForm() { 
     document.getElementById("income").value = " ";
     document.getElementById("rent").value = " ";
     document.getElementById("food").value = " ";
     document.getElementById("transport").value = " ";
     document.getElementById("other").value = " ";
    
     document.getElementById("totalExpenses").innerHTML="0";
     document.getElementById("savings").innerHTML="0";
}





