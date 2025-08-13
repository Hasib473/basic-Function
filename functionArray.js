function sumOfArray(numbers){
    let sum=0;
    for(const number of numbers){
        sum+=number;

    }
    return sum;


}
const nums=[2,4,5,6]

const sum= sumOfArray(nums);
console.log( "sum of the Array is : "+sum);