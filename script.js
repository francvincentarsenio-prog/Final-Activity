const table = document.getElementById("scoreTable");
const rows = table.tBodies[0].rows;

for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const inputs = row.getElementsByClassName("score");
    const totalCell = row.getElementsByClassName("total")[0];

    let remarkCell = row.getElementsByClassName("remark")[0];
    if (!remarkCell) {
        remarkCell = document.createElement("td");
        remarkCell.className = "remark";
        row.appendChild(remarkCell);
    }

    for (let c = 0; c < inputs.length; c++) {
        inputs[c].addEventListener("input", function() {
            let total = 0;

            for (let f = 0; k < inputs.length; f++) {
                total += Number(inputs[f].value) || 0;
            }

            totalCell.textContent = total;

            if (total >= 36) {
                remarkCell.textContent = "The Best";
            } else if (total >= 25) {
                remarkCell.textContent = "Not Bad";
            } else if (total > 0) {
                remarkCell.textContent = "thats Ok";
            } else {
                remarkCell.textContent = "";
            }
        });
    }
}
