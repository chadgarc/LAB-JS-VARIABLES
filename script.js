
function formatFullName(firstName, lastName){

    // This method is reliable to verify type detection, we only want strings and no empty strings
    if( Object.prototype.toString.call(firstName) !== '[object String]' || Object.prototype.toString.call(lastName) !== '[object String]' 
        || firstName === "" || lastName === "")
        {
        return 'Invalid name input'
    }
    // This way we'll make sure to Upper case the first character and lower case everything else
    // So, it will be capitalized for real
    lastName = lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase();
    firstName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();

    return `${lastName}, ${firstName}`
}

formatFullName("bRyan","sanToS");

// function calculateTotalCost(price, quantity, taxRate){

//     // The calculation will only take place if every data is a number
//     // I added "" because it seems it can be treated as a zero
//     if( isFinite(price) && isFinite(quantity) && isFinite(taxRate) &&
//         price !== "" && quantity !== "" && taxRate !== "" ){

//         if(taxRate > 1){
//             taxRate = taxRate / 100
//         }

//         // Tax rate should be entered as .07.5 that is 7.5/100
//         // if not it will be converted from 7.5
//         let totalCost = ( price * quantity ) * ( 1 + taxRate );

//         // I rounded to avoid mor than two decimals
//         totalCost = Math.round( totalCost * 100 ) / 100;

//         return totalCost;
//     } 

//     return "Invalid input"
// }

function checkEligibility(age, isEmployed){

    if ( age <= 18 ){
        return 'Not elegible'

    }else if( age > 18 && isEmployed ){
        return 'Elegible'

    } else if( age > 18 && !isEmployed ){
        return 'Conditionally elegible'

    } else {
        return 'Invalid entries'
    }
}

function calculateTotalCost(price, quantity, taxRate, discount = 0){

    if( isFinite(price) && isFinite(quantity) && isFinite(taxRate) && isFinite(discount) &&
        price !== "" && quantity !== "" && taxRate !== "" && discount !== "" ){

        if(taxRate > 1){
            taxRate = taxRate / 100
        }

        let totalCost = ( price * quantity * ( 1 - (discount / 100) ) ) * ( 1 + taxRate ) ;

        // I rounded to avoid mor than two decimals
        totalCost = Math.round( totalCost * 100 ) / 100;

        return totalCost;
    } 

    return "Invalid input"

}

// After completing this activity, take a few minutes to reflect on the following questions:

// How did you approach creating more flexible functions with parameters?
// It was easy

// What challenges did you face while incorporating conditional logic in your functions?
// None, I already know basic programming

// How does refactoring improve the readability and maintainability of your code?
// deleting redundant code you might added BeforeUnloadEvent, improving code