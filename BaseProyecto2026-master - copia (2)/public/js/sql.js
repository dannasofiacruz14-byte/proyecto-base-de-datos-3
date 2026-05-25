

const postButton = document.getElementById("postBtn");
const loginButton = document.getElementById("loginBtn"); 
const getOneButton = document.getElementById("getOneBtn");
const getallButton = document.getElementById("getAllBtn");


const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const idInput = document.getElementById("idInput"); 


postButton.addEventListener('click', async function () {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!name || !email || !password) {
        document.getElementById('postResult').innerText = "Completa todos los campos ";
        return;
    }

    const data = { name, email, password };

    try {
        const response = await fetch('/users', { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            document.getElementById('postResult').innerText = result.error || "Error";
            return;
        }

        document.getElementById('postResult').innerText = "Usuario creado con Hash Propio ✔️";

        
        nameInput.value = "";
        emailInput.value = "";
        passwordInput.value = "";

    } catch (error) {
        console.error('Error:', error);
        document.getElementById('postResult').innerText = 'Error de conexión';
    }
});


if (loginButton) {
    loginButton.addEventListener('click', async function () {
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (!email || !password) {
            document.getElementById('postResult').innerText = "Ingresa correo y contraseña para iniciar sesión ";
            return;
        }

        const data = { email, password };

        try {
            const response = await fetch('/users/login', { 
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (!response.ok) {
                document.getElementById('postResult').innerText = result.error || "Credenciales incorrectas ";
                return;
            }

            document.getElementById('postResult').innerText = `${result.mensaje}``(ID: ${result.usuario.id_user})`;
            
            
            sessionStorage.setItem('id_usuario_logueado', result.usuario.id_user);

        } catch (error) {
            console.error('Error:', error);
            document.getElementById('postResult').innerText = 'Error en el inicio de sesión';
        }
    });
}


getOneButton.addEventListener('click', async function () {
    const id = idInput.value.trim();

    if (!id) {
        document.getElementById('getOneResult').innerHTML = '<li>Ingresa un ID </li>';
        return;
    }

    try {
        const response = await fetch`(/users/${id})`; 
        const data = await response.json();

        const resultContainer = document.getElementById('getOneResult');
        resultContainer.innerHTML = '';

        if (!response.ok || data.error) {
            resultContainer.innerHTML = '<li>No encontrado</li>';
            return;
        }

        const li = document.createElement('li');
        li.textContent = `ID: ${data.id_user} | ${data.name} | ${data.email}`;
        resultContainer.appendChild(li);

    } catch (error) {
        console.error('Error:', error);
        document.getElementById('getOneResult').innerHTML = '<li>Error</li>';
    }
});