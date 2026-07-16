//Check if Array is Sorted

const if_sorted = function(arr)
{
    for (let i = 0 ; i < arr.length -1 ; i++)
        {
            if(arr[i] > arr[i+1])
            {
                console.log("NOT SORTED") ;
                return;
            }
        
        }
        console.log("SORTED");

    
}

const x = [1, 2, 3, 5, 5, 6, 7];

if_sorted(x);



//Return Numbers Greater Than a Value


const get_greater = function(arr , value)
{
    let greater = [] ;
    for (let i = 0 ; i < arr.length ; i++)
    {
        if(arr[i] > value)
            greater.push(arr[i]) 
    }
    return greater
}

const y = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(get_greater(y , 5));