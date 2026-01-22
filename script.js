function validaccess(){
    const fullName = document.getElementById("fullName").value || "Unknown User";
    const ageInput = document.getElementById("age").value || "0";
    const roleInput = document.getElementById("role").value || "";
    const rulesInput = document.querySelector('input[name="rules"]:checked') ? document.querySelector('input[name="rules"]:checked').value : "no";
    const timeInput = document.getElementById("hour").value || "0";
    let acceptance = false;
    let riskLevel = 0;

    const age = parseInt(ageInput, 10) || 0;
    const time = parseInt(timeInput, 10) || 0;
    const role = roleInput.toLowerCase();
    const rules = rulesInput.toLowerCase();

    function showInfo() {
        alert("info:nombre: " + fullName + "\nrole: " + roleInput + "\nage: " + age + "\nrisk level: " + riskLevel + "\naccess granted, welcome to the lab!");
    }

    if (age < 18) {
        alert("Access Denied you need been an adult");
    } else {
        if (age >= 18 && age <= 20) {
            riskLevel++;
        }

        if (role !== "coder" && role !== "tutor" && role !== "visitor") {
            alert("Access Denied your role is not recognized");
        } else {
            if (role === "visitor") {
                riskLevel++;
            }

            if (rules !== "yes") {
                alert("Access Denied you need to accept the lab rules ");
            } else {
                acceptance = true;

                if (time < 1 || time > 12) {
                    alert("Access Denied invalid hour");
                } else {
                    if (time < 2) {
                        riskLevel++;
                    }

                    if (role === "coder" && time >= 4) {
                        riskLevel--;
                        if (riskLevel < 0) {
                            riskLevel = 0;
                        }
                        alert("processing...");
                        alert("access granted, welcome to the lab!");
                        showInfo();
                    } else {
                        alert("access under review, please wait...");

                        if (riskLevel >= 2) {
                            alert("Access granted, welcome to the lab!");
                            alert("you have a high risk level");
                            showInfo();
                        } else {
                            alert("access granted, welcome to the lab!");
                            showInfo();
                        }
                    }
                }
            }
        }
    }
}