 function addTask() {
            let input = document.getElementById("taskInput");
            let taskText = input.value;

            if (taskText === "") {
                alert("Pehle kuch likhiye!");
                return;
            }

            let ul = document.getElementById("taskList");
            let li = document.createElement("li");

            // Task ka text ek span mein rakha hai
            let span = document.createElement("span");
            span.innerText = taskText;
            li.appendChild(span);

            // Ek div buttons ko group karne ke liye
            let buttonGroup = document.createElement("div");

            // Done Button
            let doneBtn = document.createElement("button");
            doneBtn.innerText = "Done";
            doneBtn.className = "done-btn";
            doneBtn.onclick = function() {
                span.classList.toggle("completed");
            };

            // Delete Button
            let deleteBtn = document.createElement("button");
            deleteBtn.innerText = "Delete";
            deleteBtn.className = "delete-btn";
            deleteBtn.onclick = function() {
                li.remove();
            };

            buttonGroup.appendChild(doneBtn);
            buttonGroup.appendChild(deleteBtn);
            li.appendChild(buttonGroup);
            ul.appendChild(li);

            // Input field saaf karne ke liye
            input.value = "";
        }