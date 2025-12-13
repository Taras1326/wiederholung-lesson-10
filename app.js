// Завдання "Лічильник": Створіть лічильник, який збільшується на одиницю кожну секунду. 
// Виводьте значення лічильника на сторінці.

// const elemREf = document.querySelector(".h1-1")
// let count = 0

// setInterval(() => {
//     count +=1
//     elemREf.textContent = count
// }, 1000)


// Завдання "Зміна кольору": Створіть блок, який змінює свій фоновий колір кожні 3 секунди. 
// Використовуйте setInterval для зміни кольору.

// const boxRef = document.querySelector(".box")
// const clickBox = document.querySelector(".button")

// const clickRef = setInterval(() => {
//     const red = Math.round(Math.random()*(255 - 1) + 1)
//     const green = Math.round(Math.random()*(255 - 1) + 1)
//     const blue = Math.round(Math.random()*(255 - 1) + 1)

//     boxRef.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`
//     // console.log(red, green, blue);
// }, 500)

// clickBox.addEventListener("click", () => {
//     clearInterval(clickRef)
// })



// const startBtn = document.querySelector(".js-start");
// const stopBtn = document.querySelector(".js-stop");
// const span = document.querySelector(".span")


function pad(n){
    return String(n).padStart(2, '0');
  }

  // Оновлює елемент із поточним часом
  function updateClock(){
    const now = new Date();
    const hh = pad(now.getHours());
    const mm = pad(now.getMinutes());
    const ss = pad(now.getSeconds());
    document.getElementById('clock').textContent = `${hh}:${mm}:${ss}`;
  }

  // Початкове відображення + синхронізація з початком секунди
  updateClock();

  // Щоб уникнути "стрибу" при завантаженні, синхронізуємо інтервал з початком наступної секунди
  const msUntilNextSecond = 1000 - (performance.now() % 1000);
  setTimeout(() => {
    updateClock();
    // далі оновлюємо рівно кожну секунду
    setInterval(updateClock, 1000);
  }, msUntilNextSecond);