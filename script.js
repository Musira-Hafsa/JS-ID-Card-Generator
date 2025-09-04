function Generator(){
let name=document.getElementById('name').value;
let roll=document.getElementById('roll').value;
let course=document.getElementById('course').value;

 if (name === "" || roll === "" || course === "") {
        alert("❌ Please fill all fields before generating the card!");
        return; // stop function
      }
let cards=`
          <div class='id-card'>
           <h2>🎓 Student ID</h2> 
          <p><strong>Name:</strong>${name}</p>
          <p><strong>Roll No:</strong>${roll}</p>
          <p><strong>Course:</strong>${course}</p>

          </div>`

document.getElementById('Generated').innerHTML=cards;

        }