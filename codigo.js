const imagenes = [
    {id:"img-1", url:"https://image.tmdb.org/t/p/w500/dFxpwRpmzpVfP1zjluH68DeQhyj.jpg"},
    {id:"img-2", url:"https://assets.vogue.com/photos/645cd9ef8ce475c1df7ded6d/master/pass/PA2023_22_0041_RGB.jpg"},
    {id:"img-3", url:"https://s.yimg.com/ny/api/res/1.2/.WlXkTgvLUK7ha.AISv1RQ--/YXBwaWQ9aGlnaGxhbmRlcjt3PTIwNDg7aD0xMzY0O2NmPXdlYnA-/https://media.zenfs.com/en/reality_tea_694/89cc4744432de5b664d87057601dd21a"}
]

const contenedor = document.querySelector("#contenedor-galeria")

function renderizarGaleria(arregloImagenes){
    const fragmento = document.createDocumentFragment()
    arregloImagenes.forEach(foto => {
        const tarjeta = document.createElement('article')
        tarjeta.dataset.id= foto.id
        const img = document.createElement('img')
        img.src = foto.url
        const boton = document.createElement('button')
        boton.classList.add('btn-eliminar')
        boton.textContent = 'Eliminar'
        boton.setAttribute('aria-label', 'Eliminar foto')
        tarjeta.appendChild(img)
        tarjeta.appendChild(boton)
        fragmento.appendChild(tarjeta)
    })
    contenedor.appendChild(fragmento)
}
renderizarGaleria(imagenes)

contenedor.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-eliminar')){
        const tarjeta = e.target.closest("article")
        tarjeta.remove()
        console.log(`Se eliminó con éxito la tarjeta`);
    }
}

)