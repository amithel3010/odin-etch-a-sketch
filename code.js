const container = document.querySelector("#container");

//create 16 divs and append them to container
for(i=0; i<16; i++)
{
    let div = document.createElement("div");
    div.classList.toggle("grid-cell");
    
    container.appendChild(div);    
}