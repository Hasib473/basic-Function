// task : 01

function mulNumber(a,b,c,d){

    const multiply= a*b*c*d;
    return multiply;

}

const resutl = mulNumber(2,2,2,2);
console.log(resutl);


// task : 02 

function divideormultiply(numbers){
    if(numbers%2!==0){
   let num= numbers*2;
        return num;
    }
    else{
       let num= numbers / 2;
        return num;
    }


}

const result = divideormultiply(20);
console.log(result);


// task : 03

function make_Avg(array , length){

    let sum =0
    for(const number of array){

        sum += number;


    }

    let avg = sum / length;

    return avg;


}

const arr =[1,2,3,4,5];
const lng= arr.length;

const rslt = make_Avg(arr,lng)
console.log(rslt)


// task : 04

function count_zero(string){
    let count=0;
    for (let i=0;  i<string.length; i++){
        if (string[i]==='0'){
            count++;
        }
    }
    return count;

    

}
const str ='001100011';
const relt = count_zero(str)
console.log(relt);

