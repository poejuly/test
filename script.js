// hidepopup

function hidepopup(){
    document.getElementById("popup").style.display = "none";    
}

//showpopup

function showpopup(){
    document.getElementById("popup").style.display = "block";    
}

//submit button

function submit(){
    let discount=document.getElementById("email").value;

    if(discount){
        alert("Your Discount Code is: DISCOUNT10");
        hidepopup();
    }else{
        alert("Please enter your email address to receive the discount code.");
    }
}

// nav toggle for small screen

document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('primary-navigation');

    navToggle.addEventListener('click', function() {
        nav.classList.toggle('open');
    });
});