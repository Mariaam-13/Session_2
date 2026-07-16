
let orders = [
    {
        id: 1,
        product: "Laptop",
        amount: 3 ,
        price: 10000,
        status:  "cancelled",
        stockAvailable: false
    },
    {
        id: 2,
        product: "Phone",
        amount: 5 ,
        price: 5000 ,
        status: "valid",
        stockAvailable: true
    }
];

let processed = 0 ;
let stock_row = 0 ;
let total_rev = 0;
let success = 0;
 
for (let i = 0; i < orders.length; i++) {
    

    if(orders[i].status ==="cancelled" || orders[i].status === "invalid" )
    {
        stock_row++ ;
        continue ;
    }

    if(orders[i].stockAvailable === false)
    {
        stock_row++;

        if(stock_row == 3)
        {
                console.log("System stopped due to critical failure");
                break ;
        }
        continue;
        
    }

   

    if(orders[i].status === "valid" && orders[i].stockAvailable === true)
    {
        total_rev += orders[i].price * orders[i].amount ;
        processed++ ;
        success++ ;
        stock_row = 0; 

    }

 
    
}
 
console.log("Total Revenue:", total_rev);
console.log("Successful Orders:", success);
console.log("Processed Orders:", processed);
