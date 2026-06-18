const container = document.querySelector("#container");

let gridSizeInPixels = 480;
let gridCellsNumber = 16;

//create 16 divs and append them to container
for (let i = 0; i < gridCellsNumber; i++)
{
    for (let j = 0; j < gridCellsNumber; j++)
    {
        let div = document.createElement("div");
        div.classList.toggle("grid-cell");
        div.id = `grid-cell-${i}-${j}`;

        div.style.width = `${gridSizeInPixels/gridCellsNumber}px`;

        container.appendChild(div);

        div.addEventListener("mouseenter",()=> div.classList.add("colored"));
    }
}