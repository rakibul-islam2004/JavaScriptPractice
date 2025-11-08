const selectionSort = (arr) =>{
    const length = arr.length;
    for(let i = 0; i<length-1; i++){
        let j = i+1;
        while(j<length){
            if(arr[i] > arr[j]){
                [arr[i] , arr[j]] = [arr[j] , arr[i]];
            }
            j++;
        }    
    }
    return arr;
}

console.log(selectionSort([5,4,3,1,2]));