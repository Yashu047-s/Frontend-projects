let button = document.getElementById("toggleBtn");

button.onclick = function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        button.innerHTML = "Light Mode";
    }
    else{
        button.innerHTML = "Dark Mode";
    }
};