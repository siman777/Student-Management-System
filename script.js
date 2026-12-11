let data=[];
const body = document.querySelector(".table-body");
const sortAZButton = document.querySelector(".sortatoz");
const sortZAButton = document.querySelector(".sortztoa");
const sortByMarksButton = document.querySelector(".sortbymarks");
const sortByPassingButton = document.querySelector(".sortbypssing");
const sortByClassButton = document.querySelector(".sortbyclass");
const sortByGenderButton = document.querySelector(".sortbygender");
const maleCaption = document.querySelector(".male-caption")
const femaleTable = document.querySelector("#female-table");
const femaleTableBody = document.querySelector("#female-table-body");

function showAll(data, tableBody = body) {
    // A regular call shows only the original table.
    if (tableBody === body) {
        maleCaption.hidden = true;
        femaleTable.hidden = true;
    }

    tableBody.replaceChildren();
    data.map((ele, index) => {
        const newRow = document.createElement("tr");
        const i = document.createElement("td");
        i.textContent = index+1;
        const n = document.createElement("td");

        const avatar = document.createElement("img");
        avatar.src = ele.img_src;
        avatar.alt = "";
        avatar.className = "student-avatar";
        n.append(avatar, `${ele.first_name} ${ele.last_name}`);
        
        const g = document.createElement("td");
        g.textContent = `${ele.gender}`;
        const c = document.createElement("td");
        c.textContent = `${ele.class}`;
        const m = document.createElement("td");
        m.textContent = `${ele.marks}`;
        const p = document.createElement("td");
        p.textContent = ele.passing ? "passing" : "failed";
        const e = document.createElement("td");
        e.textContent = `${ele.email}`;

        newRow.append(i, n, g, c, m, p, e);
        tableBody.appendChild(newRow);
    })
}

function cmpAZ(a, b) {
    const nameA = `${a.first_name} ${a.last_name}`;
    const nameB = `${b.first_name} ${b.last_name}`;

    return nameA.localeCompare(nameB);
}

function cmpZA(a, b) {
    return cmpAZ(b, a);
}

function cmpMarks(a, b) {
    return a.marks - b.marks;
}

function cmpClass(a, b) {
    return a.class - b.class;
}

sortAZButton.addEventListener("click", () => {

    let newData = [...data].sort(cmpAZ);
    showAll(newData);
})

sortZAButton.addEventListener("click", () => {
    let newData = [...data].sort(cmpZA);
    showAll(newData);
})

sortByMarksButton.addEventListener("click", () => {
    let newData = [...data].sort(cmpMarks);
    showAll(newData);
})

sortByPassingButton.addEventListener("click", () => {
    let newData = [...data].filter((ele) => {
        return ele.passing === true;
    })
    showAll(newData);
})

sortByClassButton.addEventListener("click", () => {
    let newData = [...data].sort(cmpClass);
    showAll(newData);
})


sortByGenderButton.addEventListener("click", () => {
    const mst = [...data].filter((ele) => ele.gender === "Male");
    showAll(mst);
    femaleTable.hidden = false;
    maleCaption.hidden = false;
    const fst = [...data].filter((ele) => ele.gender === "Female");
    showAll(fst, femaleTableBody);
})


const searchBnt = document.querySelector(".search-button");
const input = document.querySelector('input[name="search"]')
function handleSearch() {
    const query = input.value.trim().toLowerCase();
    const filterData = data.filter(ele => {
        const firstName = ele.first_name.toLowerCase();
        const lastName = ele.last_name.toLowerCase();
        const email = ele.email.toLowerCase();

        return firstName.includes(query) ||
            lastName.includes(query) ||
            email.includes(query);
    })

    showAll(filterData);
}

input.addEventListener("input", handleSearch);
searchBnt.addEventListener("click", handleSearch);


async function loadStudents() {
    try {
        const response = await fetch("./students.json");

        if (!response.ok) {
            throw new Error(`Could not load students.json (${response.status})`);
        }

        data = await response.json();
        showAll(data);
    } catch (error) {
        console.error(error.message);
    }
}

loadStudents();
showAll(data);
