document.getElementById('postDocBtn').addEventListener('click', async () => {
    const name = document.getElementById('docName').value;
    const speciality = document.getElementById('docSpec').value;
    const description = document.getElementById('docDesc').value;

    const response = await fetch('/doctors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, speciality, description })
    });

    if (response.ok) {
        alert("Doctor creado");
        location.reload();
    }
});

document.getElementById('getAllDocsBtn').addEventListener('click', async () => {
    const response = await fetch('/doctors');
    const data = await response.json();
    const list = document.getElementById('docsResult');
    
    list.innerHTML = ""; 
    data.forEach(doc => {
        const li = document.createElement('li');
        
        li.textContent = 'ID: ${doc.id_doctors} - ${doc.name} (${doc.speciality})';
        list.appendChild(li);
    });
});