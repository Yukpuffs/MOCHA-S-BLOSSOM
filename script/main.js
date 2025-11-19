

/*--------------------------------Carrito de compras---------------------*/


const productoslis = document.getElementById('listaproductos')
let productos = JSON.parse(localStorage.getItem("carrito")) || []

if (productoslis) {

    productoslis.addEventListener('click', event => {

        if (event.target.classList.contains('btn-carrito')) {

            const card = event.target.closest('.card')
            
            const productoInfo = {
                img: card.querySelector('img').src,
                cantidad: 1,
                tipo: card.querySelector('h5').textContent,
                descripcion: card.querySelector('p').textContent
            }

            const existe = productos.some(p => p.tipo === productoInfo.tipo)

            if (existe) {
                productos = productos.map(p => {
                    if (p.tipo === productoInfo.tipo) {
                        p.cantidad++
                    }
                    return p
                })
            } else {
                productos.push(productoInfo)
            }

            localStorage.setItem("carrito", JSON.stringify(productos))

        }
    })
}



const mostrarCarrito = () =>{

    productos = JSON.parse(localStorage.getItem("carrito")) || []

    const contenedor = document.getElementById('carrito')
    if (!contenedor) return  

    contenedor.innerHTML = ''

    productos.forEach( producto =>{
        const cont = document.createElement('div')
        cont.classList.add('par')
        cont.innerHTML = `
            <div class="container-fluid">
                <div class="row" id="listaproductos"> 
                <div class="col-lg-4 col-md-4 col-sm-6 cardd p-5">
                    <div class="card h-40 par" >
                        <img src="${producto.img}" class="card-img-top img-fluid">
                            <div class="card-body">
                                <h5>${producto.tipo}</h5>
                                <p>${producto.descripcion}</p>
                                <p><strong>Cantidad:</strong> ${producto.cantidad}</p>    
                            </div>
                    </div>
                </div>
            </div>    
            `
        contenedor.appendChild(cont)
    })
}

const contenedor = document.getElementById("carrito")
const carrito = JSON.parse(localStorage.getItem("carrito")) || []

if (contenedor && carrito.length > 0) {

    contenedor.innerHTML = ''

    carrito.forEach(producto => {

        const div = document.createElement("div")
        div.classList.add("par")

        div.innerHTML = `
            <div class="container-fluid">
                <div class="row" id="listaproductos"> 
                <div class="col-lg-4 col-md-4 col-sm-6 cardd pb-3">
                    <div class="card h-40 par" >
                        <img <img src="${producto.img}" class="card-img-top img-fluid">
                            <div class="card-body">
                                <h5>${producto.tipo}</h5>
                                <p>${producto.descripcion}</p>
                                <p><strong>Cantidad:</strong> ${producto.cantidad}</p>    
                            </div>
                    </div>
                </div>
            </div>    
            `
        contenedor.appendChild(div)
    })

} 


/*-------------------------------------cuenta--------------------------------------- */

const botonAper = document.getElementById('boton-aper');
const usuario = document.getElementById('usuario').querySelectorAll('input')


if (botonAper){
    botonAper.addEventListener("click", () => {

    const estaDeshabilitado = usuario[0].hasAttribute('disabled');

    if (estaDeshabilitado) {
        usuario.forEach(input => input.removeAttribute('disabled'));
    } else {
        usuario.forEach(input => input.setAttribute('disabled', 'true'));
    }
    });
}


