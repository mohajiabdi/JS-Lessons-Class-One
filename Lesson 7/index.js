
let dayNumber = 10;
let dayname;


switch(dayNumber){
    case 1:
        dayname = "Sabti";
        break;
    case 2:
        dayname = "Ahad";
        break;
    case 3:
        dayname = "Isnin";
        break;
    case 4:
        dayname = "Talaado";
        break;
    case 5:
        dayname = "Arbaco";
        break;
    case 6:
        dayname = "Khamiis";
        break;
    case 7:
        dayname = "Jimco";
        break;
    default: 
        dayname = "Maalin jirta ma ahan";
}


let fruit = "Caano";
let category;

switch(fruit){
    case "Tufaax":
    case "Liin":
    case "Qare":
        category = "Khudaar";
        console.log(category);
        break;
    case "Bariis":
    case "Baasto":
    case "Bur":
        category = "Cunto";
        console.log(category);
        break;
    case "Caano":
    case "Caano fadhi":
        category = "Cabitaan";
        console.log(category);
        break;
    default:
        category = "Ma jiro nooc cunto ah oo la aqoonsan yahay";
        console.log(category);
}

// for loop 
// for loop syntax
//for (initialization; condition; increment/decrement) {

for (let i = 0; i < 5; i++){
    console.log("hello world " + i);
}


for (let i = 10; i > 0 ; i--  ){
    console.log();
}

for (let i = 1; i <=10; i++ ){
    console.log(i);
}