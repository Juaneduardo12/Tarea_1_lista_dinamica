
const input = document.getElementById('tareaInput');
const botonAgregar = document.getElementById('agregarBtn');
const lista = document.getElementById('listaTareas')
botonAgregar.addEventListener('click', () => {
    const textoTarea = input.value.trim()
    
    if (textoTarea === '') return
    
    const li = document.createElement('li');
    const btnEliminar = document.createElement('button')

    li.textContent = textoTarea;
    btnEliminar.textContent = 'Eliminar'
    
    btnEliminar.addEventListener('click', () => {
        lista.removeChild(li);
    })

    li.appendChild(btnEliminar);
    lista.appendChild(li)
    
    input.value = '';
});