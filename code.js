const container = document.querySelector("#container");

//create 16 divs and append them to container
for (let i = 0; i < 16; i++)
{
    for (let j = 0; j < 16; j++)
    {
        let div = document.createElement("div");
        div.classList.toggle("grid-cell");

        container.appendChild(div);
    }
}