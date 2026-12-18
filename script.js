
let like1 = document.getElementById("like1")
let heart1 = document.getElementById("heart1")
let text1 = document.getElementById("text1")

like1.addEventListener("click", function() {

    if (text1.innerHTML == "Yoqtirish") {
        text1.innerHTML = "Yoqtirildi"
        heart1.classList.add("text-red-500")
        heart1.classList.remove("text-white")
        like1.classList.add("bg-red-100")
    } else {
        text1.innerHTML = "Yoqtirish"
        heart1.classList.remove("text-red-500")
        heart1.classList.add("text-white")
        like1.classList.remove("bg-red-100")
    }

})

let like2 = document.getElementById("like2")
let heart2 = document.getElementById("heart2")
let text2 = document.getElementById("text2")

like2.addEventListener("click", function() {

    if (text2.innerHTML == "Yoqtirish") {
        text2.innerHTML = "Yoqtirildi"
        heart2.classList.add("text-red-500")
        heart2.classList.remove("text-white")
        like2.classList.add("bg-red-100")
    } else {
        text2.innerHTML = "Yoqtirish"
        heart2.classList.remove("text-red-500")
        heart2.classList.add("text-white")
        like2.classList.remove("bg-red-100")
    }

})

let like3 = document.getElementById("like3")
let heart3 = document.getElementById("heart3")
let text3 = document.getElementById("text3")

like3.addEventListener("click", function() {

    if (text3.innerHTML == "Yoqtirish") {
        text3.innerHTML = "Yoqtirildi"
        heart3.classList.add("text-red-500")
        heart3.classList.remove("text-white")
        like3.classList.add("bg-red-100")
    } else {
        text3.innerHTML = "Yoqtirish"
        heart3.classList.remove("text-red-500")
        heart3.classList.add("text-white")
        like3.classList.remove("bg-red-100")
    }

})