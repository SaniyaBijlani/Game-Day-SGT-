const SortBtn = document.getElementById('sort-score-btn');
const input = document.getElementById('input');
const tbody = document.getElementById('table-body');
const filterBtn = document.getElementById('filter-Btn');
let container = document.getElementById('contain');
let msg = document.getElementById('msg');

const students = [
    {name:"saniya",score:"85"},
    {name:"tina",score:"34"},
    {name:"mina",score:"98"},
    {name:"rohan",score:"54"},
];

SortBtn.addEventListener('click',()=>
{
    let sorted=students.sort((a , b) => b.score - a.score);
    displayStudents();
});

function displayStudents()
{
    for(let i = 0; i<students.length ;i++)
        {
            let tr = document.createElement('tr');
            let td1 = document.createElement('td');
            let td2 = document.createElement('td');
    
            td1.textContent = students[i].name;
            td2.textContent = students[i].score;
            tr.appendChild(td1);
            tr.appendChild(td2);
            tbody.appendChild(tr);
        }
}

input.addEventListener('input',(e)=>{
    for(let elem of students)
        {
            if(elem.name.includes(e.target.value))
                {
                    msg.textContent = e.target.value;
                    console.log(e.target.value);
                }
        }
})

   
