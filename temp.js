const input=document.getElementById("input");
// input=window.prompt("Enter the Input");
const cel=document.getElementById("cel");
const fa=document.getElementById("fa");
const bu=document.getElementById("bu");
const h5=document.getElementById("h5");

// bu.onclick=function(){
    
//     let num=Number(input.value);
//     if(num=="")
//     {
//         h5.textContent=window.alert("Enter the input");
//     }
//     if(cel.checked)
//     {let result=(num*9/5)+32;
//         h5.textContent=`youe convertion is ${result} F`;
//     }
//     else if(fa.checked)
//     {let result=((num-32)*5/9);
//         h5.textContent=`youe convertion is ${result.toFixed(2)} C`;
//     }
//     else{
//         h5.textContent="Select the valid option above!!";
//     }
//     // else if{
//     //     h5.textContent="Enter the faaa";
//     // }
// }
 function convert(){
     let num=Number(input.value);
    if(num=="")
    {
        h5.textContent=window.alert("Enter the input");
    }
    if(cel.checked)
    {let result=(num*9/5)+32;
        h5.textContent=`youe convertion is ${result} F`;
    }
    else if(fa.checked)
    {let result=((num-32)*5/9);
        h5.textContent=`youe convertion is ${result.toFixed(2)} C`;
    }
    else{
        h5.textContent="Select the valid option above!!";
    }
}