    
const buttons = document.querySelectorAll(".show");

buttons.forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        const target = button.getAttribute("data-target");

        window.location.href = "./discount.html#" + target;

    });

});