document.addEventListener('DOMContentLoaded', () => {
    const btnMigracion = document.querySelector('button[onclick*="ETL"]') || document.querySelector('.bg-red-600') || document.getElementsByTagName('button')[3];
    const respuestaContenedor = document.querySelector('.bg-yellow-100 div') || document.querySelector('section div') || document.body;

    document.querySelectorAll('button').forEach(boton => {
        if (boton.innerText.includes('Simular')) {
            boton.addEventListener('click', async (e) => {
                e.preventDefault();
                
                let pName = "Contenido Skincare";
                let pType = "click";
                let pDoc = null;

                const card = boton.closest('div') || boton.parentElement;
                if (card) {
                    const texto = card.innerText;
                    if (texto.includes('Serum')) {
                        pName = "Serum Vitamina C";
                        pType = "click_producto";
                    } else if (texto.includes('Mendoza')) {
                        pName = "Perfil Medico";
                        pType = "click_medico";
                        pDoc = 1;
                    }
                }

                try {
                    await fetch('/api/interactions/click', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            users_id_user: sessionStorage.getItem('id_usuario_logueado') || 1,
                            doctors_id_doctors: pDoc,
                            product_name: pName,
                            type: pType,
                            comment: "Interaccion simulada desde interfaz",
                            rating: 5
                        })
                    });
                    alert("Interaccion registrada en Firebase NoSQL");
                } catch (err) {
                    alert("Error en el registro de la simulacion");
                }
            });
        }
    });

    if (btnMigracion) {
        btnMigracion.addEventListener('click', async (e) => {
            e.preventDefault();
            
            try {
                const response = await fetch('/api/interactions/etl', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' }
                });
                
                const result = await response.json();
                
                if (response.ok) {
                    alert(result.mensaje + "\n" + result.detalles);
                    location.reload();
                } else {
                    alert("Error en la migracion: " + result.error);
                }
            } catch (error) {
                alert("Error de conexion con el motor ETL");
            }
        });
    }
});