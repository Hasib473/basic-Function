// function evenNumber(number){
//     let evenarr=[];
//     for(const numbers of number){
//         if(numbers%2===0){
//             evenarr.push(numbers)

//         }
//     }
//     return evenarr;

// }

// const arr=[1,2,3,4,5,6,7,8];
// const evenset=evenNumber(arr);
// console.log(evenset);


// sum of even numer 

function sumOfEvennumber(number){
    let evenSum=0
    for(const numbers of number){
        if(numbers%2===0){
            evenSum+=numbers;

        }
    }


    return evenSum;
}

const arr=[1,2,3,4,5,6,7,8]
const sumofeven=sumOfEvennumber(arr);

console.log("the total sum of odd number is : "+ sumofeven);