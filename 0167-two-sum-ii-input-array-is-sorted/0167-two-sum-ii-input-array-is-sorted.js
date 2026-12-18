/**
 * @param {number[]} numbers
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(numbers, target) {
    let map=new Map();

    for(let i=0;i<numbers.length;i++){
        let need=target-numbers[i];
        if(map.has(need)){
            return [map.get(need)+1,i+1];
        }else{
            map.set(numbers[i],i);
        }
    }
};