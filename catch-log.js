const form=document.getElementById("catchForm");
form.addEventListener("submit",e=>{
e.preventDefault();
const d=new FormData(form);
const row=[new Date().toISOString(),d.get("nearestTown"),d.get("fishType"),d.get("quantity"),d.get("hours")];
let csv=localStorage.getItem("catchLogCSV");
if(!csv){csv="Date,Nearest Town,Fish Type,Quantity,Hours Fishing\n";}
csv+=row.map(v=>`"${v}"`).join(",")+"\n";
localStorage.setItem("catchLogCSV",csv);
const blob=new Blob([csv],{type:"text/csv"});
const a=document.createElement("a");
a.href=URL.createObjectURL(blob);
a.download="catch-log.csv";
a.click();
form.reset();
});
