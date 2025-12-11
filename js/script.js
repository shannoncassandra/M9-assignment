// CREATE AN ARRAY OF EMPLOYEES
let arrEmployees = [
    [34123413, "Zak Ruvalcaba", 3424, "zak@vectacorp.com", "Executive"],
    [23424665, "Sally Smith", 2344, "sally@vectacorp.com", "Administrative"],
    [12341244, "Mark Martin", 5352, "mark@vectacorp.com", "Sales"],
    [14545423, "Robin Banks", 7867, "robin@vectacorp.com", "Marketing"],
    [13413453, "Sue Wedge", 1235, "sue@vectacorp.com", "QA"]
]

// GET DOM ELEMENTS
let empTable    = document.querySelector('#employees')
let empCount    = document.querySelector('#empCount')

// BUILD THE EMPLOYEES TABLE WHEN THE PAGE LOADS
buildGrid(arrEmployees)

// DELETE EMPLOYEE
empTable.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
        // CONFIRM THE DELETE
        if (confirm('Are you sure you want to delete this employee?')) {
            // GET THE SELECTED ROWINDEX FOR THE TR (PARENTNODE.PARENTNODE)
            let rowIndex = e.target.parentNode.parentNode.rowIndex
            // REMOVE EMPLOYEE FROM ARRAY
            empTable.deleteRow(rowIndex)
        }
    }
})

// BUILD THE EMPLOYEES GRID
function buildGrid(arrEmployees) {
    // REMOVE THE EXISTING SET OF ROWS BY REMOVING THE ENTIRE TBODY SECTION
    empTable.lastElementChild.remove()
    // REBUILD THE TBODY FROM SCRATCH
    let tbody = document.createElement('tbody')
    // LOOP THROUGH THE ARRAY OF EMPLOYEES
    // REBUILDING THE ROW STRUCTURE
    for (let employee of arrEmployees) {
        tbody.innerHTML += 
        `
        <tr>
            <td>${employee[0]}</td>
            <td>${employee[1]}</td>
            <td>${employee[2]}</td>
            <td><a href="mailto:${employee[3]}">${employee[3]}</a></td>
            <td>${employee[4]}</td>
            <td><button class="btn btn-sm btn-danger delete">X</button></td>
        </tr>
        `
    }
    // BIND THE TBODY TO THE EMPLOYEE TABLE
    empTable.appendChild(tbody)
    // UPDATE EMPLOYEE COUNT
    empCount.value = `(${arrEmployees.length})`
}

// Your first step will be to move the employee data (pictured below) into a JSON file.
// Place this within a folder called data (already created for you) and name the file employees.json.

data/arrEmployees.json

// You’ll need to convert each nested array into JSON format in order for it to work correctly. 
// This means that each nested array will now be an object. Since that’s the case, you’ll need to add a key for each value.

[
  {
    "id": 34123413,
    "name": "Zak Ruvalcaba",
    "extension": 3424,
    "email": "zak@vectacorp.com",
    "department": "Executive"
  },
  {
    "id": 23424665,
    "name": "Sally Smith",
    "extension": 2344,
    "email": "sally@vectacorp.com",
    "department": "Administrative"
  },
  {
    "id": 12341244,
    "name": "Mark Martin",
    "extension": 5352,
    "email": "mark@vectacorp.com",
    "department": "Sales"
  }
    {
    "id": 14545423,
    "name": "Robin Banks",
    "extension": 7867,
    "email": "robin@vectacorp.com"",
    "department": "Marketing"
  }
    {
    "id": 13413453,
    "name": "Sue Wedge",
    "extension": 1235,
    "email": "sue@vectacorp.com",
    "department": "QA"
  }
]

// Your second step will be to move the loading of the JSON data into a module named init.js.
// This module folder (already created for you) will be called modules and will reside within the js folder. 
// Within the init.js file, use async / await to load the JSON data and return it back into the buildGrid() function.

function init() {
    // DISPLAY COMMAND MENU
    console.log('The Employee Management Application')
    console.log('-----------------------------------')
    console.log('COMMAND MENU')
    console.log('show - Show all employees')
    console.log('add - Add an employee')
    console.log('del - Delete an employee')
    console.log('exit - Exit the application')
    console.log('-----------------------------------')
    console.log('')
    // START WITH AN EMPTY ARRAY
    let arrEmployees = []
    // FETCH THE JSON DATA
    fetch('../data/employees.json')
        .then( response => response.json() )
        .then( data => {
            for (let employee of data.employees) {
                arrEmployees.push(`${employee.name} (${employee.title})`)
            }
            // KEEP THE USER AT THE COMMAND MENU
            do {
                // ALLOW THE USER TO ENTER A COMMAND
                let command = prompt('Enter command').toLowerCase()
                // CHECK AND MAKE SURE COMMAND IS NOT NULL
                if (command !== null) {
                    if (command === 'show') {
                        view(arrEmployees)
                    } else if (command === 'add') {
                        add(arrEmployees)
                    } else if (command === 'del') {
                        del(arrEmployees)
                    } else if (command === 'exit') {
                        break
                    } else {
                        alert('That is not a valid command.')
                    }
                } else {
                    alert('Please enter a command.')
                }
            } while (true)
            console.log('The program has been terminated.')
        })
        .catch( error => console.log(error.message) )
}
init()