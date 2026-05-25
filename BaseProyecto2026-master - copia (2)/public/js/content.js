document.getElementById('postContBtn').addEventListener('click', async () => {
    const data = {
        title: document.getElementById('contTitle').value,
        type: document.getElementById('contType').value,
        doctors_id_doctors: document.getElementById('contDocId').value,
        description: "Contenido médico"
    };

    const response = await fetch('/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (response.ok) alert("Contenido publicado con éxito");
});