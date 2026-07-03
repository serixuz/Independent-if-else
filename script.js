// დავალება 5.1
console.log(Math.round(Math.sqrt(127)));

// დავალება 5.2
console.log(Math.floor(Math.random() * 50) + 1);

// დავალება 5.3
console.log(Math.trunc(Math.pow(56.23, 2)));

// დავალება 5.4
let bigNum = 98;
let isBig = bigNum > 100;

console.log(isBig);

// დავალება 5.5
let num = 23;
let notBetween = num < 10 || num > 50;

console.log(notBetween);

// დავალება 5.6
let gender = 'female';

switch (gender) {
  case 'female':
    console.log('მდედრობითი სქესი');
    break;
  case 'male':
    console.log('მამრობით სქესი');
    break;

  default:
    console.log('გაურკვეველი სქესი');
}

// დავალება 5.7
let animal = 'სპილო';

if (animal !== 'სპილო') {
  alert('ეს ცხოველი სპილო არაა');
} else {
  alert('ეს ცხოველი სპილოა');
}

// დავალება 5.8
let num1 = 99;
let num2 = 19;

if (num1 > num2) {
  console.log('num1 მეტია num2–ზე');
} else if (num1 < num2) {
  console.log('num1 ნაკლებია num2–ზე');
} else {
  console.log('num1 ტოლია num2–ის');
}

// დავალება 5.9
let month = 8;

if ((month > 0 && month < 3) || month === 12) {
  console.log('ზამთარია');
} else if (month >= 3 && month <= 5) {
  console.log('გაზაფხულია');
} else if (month >= 6 && month <= 8) {
  console.log('ზაფხულია');
} else if (month >= 9 && month <= 11) {
  console.log('შემოდგომაა');
} else {
  console.log('არასწორი თვეა');
}

// დავალება 5.10
let season = 'summer';

switch (season) {
  case 'winter':
    console.log('ზამთარია');
    break;
  case 'spring':
    console.log('გაზაფხულია');
    break;
  case 'summer':
    console.log('ზაფხულია');
    break;
  case 'autumn':
    console.log('შემოდგომაა');
    break;
  default:
    console.log('წლის პერიოდი არაა განსაზღვრული ან შეცდომითაა შეყვანილი');
}

// დავალება 5.11
{
  let dayPeriod;

  let clock = 23;
  if (clock >= 0 && clock < 12) {
    dayPeriod = 'AM - დღე–ღამის პირველი პერიოდია';
  } else {
    dayPeriod = 'PM - დღე–ღამის მეორე პერიოდია';
  }
  console.log(dayPeriod);
}

// დავალება 5.12
{
  let clock = 23;
  let dayPeriod =
    clock >= 0 && clock < 12
      ? 'AM - დღე–ღამის პირველი პერიოდია'
      : 'PM - დღე–ღამის მეორე პერიოდია';

  console.log(dayPeriod);
}

// დავალება 5.13
let string = 'Hello World';

console.log(
  string.length > 100
    ? 'ტექსტის სიგრძე აჭარბებს დაშვებულ ნორმას'
    : 'ტექსტის სიგრძე დაშვებული ნორმის ფარგლებშია',
);

// დავალება 5.14
let arr = [-7, 55.4, 33, 102];

console.log(
  arr.length > 10
    ? 'ეს მასივი ვერ დამუშავდება, მისი სიგრძე აჭარბებს დაშვებულ ნორმას'
    : arr.reduce((acc, cur) => acc + cur, 0),
);

// დავალება 5.15
let phone = '+995 551 169 534';
console.log(
  phone.slice(0, 4) === '+995'
    ? 'ეს ქართული ტელეფონის ნომერია'
    : 'ეს არ არის ქართული ტელეფონის ნომერი',
);

// დავალება 5.16
{
  let myPhone = '551 169 534';
  let myPhoneIndex = myPhone.substr(0, 3);
  let indexOfBeeline = ['568', '571', '574', '579', '592', '597'];

  if (indexOfBeeline.includes(myPhoneIndex)) {
    alert(`${myPhone} - ბილაინის ნომერი`);
  } else {
    alert(`${myPhone} - გაურკვეველი ოპერატორის ნომერი`);
  }
}

// დავალება 5.17
{
  let myPhone = prompt('შეიყვანეთ თქვენი ნომერი:');
  let myPhoneIndex = myPhone.substr(0, 3);
  let indexOfMagti = ['599', '511', '551', '591', '595', '596', '598'];
  let indexOfSilknet = ['577', '593', '555', '557', '558', '514', '570'];
  let indexOfBeeline = ['568', '571', '574', '579', '592', '597'];

  if (indexOfBeeline.includes(myPhoneIndex)) {
    alert(`${myPhone} - ბილაინის ნომერი`);
  } else if (indexOfMagti.includes(myPhoneIndex)) {
    alert(`${myPhone} - მაგთის ნომერი`);
  } else if (indexOfSilknet.includes(myPhoneIndex)) {
    alert(`${myPhone} - სილქნეთის ნომერი`);
  } else {
    alert(`${myPhone} - გაურკვეველი ოპერატორის ნომერი`);
  }
}

// დავალება 5.18
const delayedNotification = () => {
  setTimeout(() => console.log('თქვენი შეკვეთა შესრულებულია'), 2000);
};

delayedNotification();

// დავალება 5.19
let timerId = setInterval(() => alert('პროცესი ჯერ არ დასრულებულა'), 1000);
setTimeout(() => {
  clearInterval(timerId);
  alert('პროცესი დასრულებულია');
}, 10000);

// დავალება 5.20
// IN HTML
