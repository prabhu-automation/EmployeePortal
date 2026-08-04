function saveEmployee(){

    let name=document.getElementById("empName").value;
    let id=document.getElementById("empId").value;

    if(name=="" || id==""){
        alert("Please enter all details");
        return;
    }

    let table=document.getElementById("empTable")
                .getElementsByTagName("tbody")[0];

    let row=table.insertRow();

    row.insertCell(0).innerHTML=name;
    row.insertCell(1).innerHTML=id;

    document.getElementById("empName").value="";
    document.getElementById("empId").value="";
}