const heightInput = document.querySelector('#height')
const weightInput = document.querySelector('#weight')
const calculateBtn = document.querySelector('.bmi-calculator__btn')


calculateBtn.addEventListener("click", calculateBMI)

function calculateBMI() {

    const height = Number(heightInput.value)
    const weight = Number(weightInput.value)

    const result = document.querySelector('.bmi-calculator__result')

    if (!height || height <= 0) {
        result.textContent = 'Please provide a valid height!'
        return;
    }
    else if (!weight || weight <= 0) {
        result.textContent = 'Please provide a valid weight!'
        return;
    }

    const heightInMeters = height / 100
    const bmi = weight / (heightInMeters * heightInMeters)

    if (bmi < 18.6) result.textContent = `Under weight : ${bmi.toFixed(1)}`
    else if (bmi >= 18.6 && bmi < 24.9) result.textContent = `Normal weight : ${bmi.toFixed(1)}`
    else result.textContent = `over weight : ${bmi.toFixed(1)}`
}
