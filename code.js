const container = document.querySelector("#container");
const settingsBtn = document.querySelector("#settings-btn");
const resetBtn = document.querySelector("#reset-btn");

resetBtn.addEventListener("click", resetGrid);
settingsBtn.addEventListener("click", HandleSettingsClick);

//an array to hold all grid cells
let grid = [];

let gridSizeInPixels = 480;
let gridCellsCount = 16;

container.style.width = `${gridSizeInPixels}px`;

generateGrid(gridCellsCount);

function generateGrid(desiredGridCellsCount)
{
    let gridCellDesiredWidth = `${gridSizeInPixels / desiredGridCellsCount}px`;

    for (let i = 0; i < desiredGridCellsCount; i++)
    {
        for (let j = 0; j < desiredGridCellsCount; j++)
        {
            let gridCell = document.createElement("div");

            gridCell.classList.toggle("grid-cell");
            //gridCell.id = `grid-cell-${i}-${j}`; //for debugging
            gridCell.style.width = gridCellDesiredWidth;
            grid.push(gridCell);

            container.appendChild(gridCell);
        }
    }

    //this is what colores the grid:
    //black:
    //grid.forEach(gridCell => gridCell.addEventListener("mouseenter", () => gridCell.classList.add("colored")))
    //random rgb
    grid.forEach(gridCell =>
    {
        gridCell.addEventListener("mouseenter", () =>
        {
            gridCell.style.backgroundColor = generateRandomColorInRGB();
        })
    }
    )
}

function HandleSettingsClick()
{
    let input = +prompt("How many cells should the grid have on each column and row?")

    console.log(`${input} is the input and it is of type: ` + typeof input);
    console.log(Number.isInteger(input));

    while (isNaN(input) || !Number.isInteger(input))
    {
        input = +prompt("please input a valid number!")
    }

    if (input > 100)
    {
        input = 100
    }
    if (input < 1)
    {
        input = 1;
    }

    gridCellsCount = input;

    resetGrid();
}

function resetGrid()
{
    grid.forEach(gridCell => gridCell.remove())
    grid.length = 0;
    generateGrid(gridCellsCount);
}

function generateRandomInt(max)
{
    return Math.floor(Math.random() * max);
}

function generateRandomColorInRGB()
{
    let r = generateRandomInt(256);
    let g = generateRandomInt(256);
    let b = generateRandomInt(256);

    return `rgb(${r},${g},${b})`;
}