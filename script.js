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