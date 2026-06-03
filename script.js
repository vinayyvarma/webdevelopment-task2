// Dark / Light Mode

const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){
        toggle.innerHTML = "☀️";
    } else {
        toggle.innerHTML = "🌙";
    }
});

// Scroll Animation

const reveals = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if(top < windowHeight - 100){
            section.classList.add("active");
        }
    });
});

reveals.forEach(section=>{
    section.classList.add("reveal");
});

// Contact Form

document.querySelector(".contact-form")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");
});
