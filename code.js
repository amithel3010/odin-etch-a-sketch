const container = document.querySelector("#container");
const settingsBtn = document.querySelector("#settings-btn");
const resetBtn = document.querySelector("#reset-btn");
const behaviorBtn = document.querySelector("#behavior-btn")

resetBtn.addEventListener("click", resetGrid);
settingsBtn.addEventListener("click", handleSettingsClick);
behaviorBtn.addEventListener("click", () =>
{
    defaultBehavior = !defaultBehavior
    resetGrid();
})

//probably a bad name for the variable.
//toggeling between black and white, and rgb randomization.
//once im more comfortable with javascript i hope to change this to a settings screen
let defaultBehavior = true;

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
            gridCell.id = `grid-cell-${i}-${j}`; //for debugging
            gridCell.style.width = gridCellDesiredWidth;
            gridCell.style.opacity = "0";
            grid.push(gridCell);

            container.appendChild(gridCell);
        }
    }

    //this is what colores the grid:
    //color in black:
    grid.forEach(gridCell =>
    {
        if (defaultBehavior)
        {
            //color in black:
            gridCell.addEventListener("mouseenter", () =>
            {
                gridCell.classList.add("colored");
                gridCell.style.backgroundColor = "black";

                let gridcellOpacityAsNumber = +gridCell.style.opacity;
                gridCell.style.opacity = `${gridcellOpacityAsNumber + 0.1}`;

            })
        }
        else
        {
            //random rgb:
            gridCell.addEventListener("mouseenter", () =>
            {
                if (!gridCell.classList.contains("colored"))
                {
                    gridCell.classList.add("colored");
                    gridCell.style.backgroundColor = generateRandomColorInRGB();
                }

                let gridcellOpacityAsNumber = +gridCell.style.opacity;
                gridCell.style.opacity = `${gridcellOpacityAsNumber + 0.1}`;

            })

        }
    }
    )
}


function handleSettingsClick()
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