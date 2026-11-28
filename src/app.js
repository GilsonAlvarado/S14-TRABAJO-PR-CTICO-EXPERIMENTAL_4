// Asignacion de turnos
const txtCliente = document.getElementById('txt-id-cliente')
const btnAsignarTurno = document.getElementById('btn-id-asignar-turno')
const txtTurnoAsignado = document.getElementById('txt-id-turno-asignado')
const txtMensaje = document.getElementById('txt-id-mensaje')

// Atencion en ventanilla
const txtTurnoAtencion = document.getElementById('txt-id-turno-atencion')
const txtClienteAtencion = document.getElementById('txt-id-cliente-atencion')
const btnAtenderSiguiente = document.getElementById('btn-id-atender-siguiente')

// Estadisticas del dia
const txtTurnosTotales = document.getElementById('txt-id-turnos-totales')
const txtTurnosAtendidos = document.getElementById('txt-id-turnos-atendidos')
const txtTurnosPendientes = document.getElementById('txt-id-turnos-pendientes')
const txtPorcentajeAtencion = document.getElementById('txt-id-porcentaje-atencion')
const txtMensajeJornada = document.getElementById('txt-id-mensaje-jornada')
const btnVerEstadisticas = document.getElementById('btn-id-ver-estadisticas')

// Lista de turnos
const tbTurnosDetalle = document.getElementById('tb-id-turnos-detalle')

// Vectores
let turnos = []
let numerosTurno = []
let historialTurnos = []

let contadorTurnos = 0
let turnosAtendidos = 0


btnAsignarTurno.addEventListener('click', function () {

    const cliente = txtCliente.value.trim()

    if (cliente == '') {
        alert('Debe ingresar el nombre del cliente.')
        txtMensaje.value = 'Debe ingresar el nombre del cliente.'
        txtCliente.focus()
        return
    }

    // Validar clientes repetidos
    const clienteRepetido = historialTurnos.some(function (turno) {
        return turno.cliente.toLowerCase() == cliente.toLowerCase()
    })

    if (clienteRepetido) {
        alert('Este cliente ya tiene un turno registrado.')
        txtMensaje.value = 'El cliente ya tiene un turno registrado.'
        txtCliente.focus()
        return
    }

    // Agregar el cliente a la cola
    const indice = turnos.length
    turnos[indice] = cliente

    contadorTurnos++

    // Generar el numero de turno
    const numTurnoFormato = 'T-' + contadorTurnos.toString().padStart(3, '0')
    numerosTurno[indice] = numTurnoFormato

    // Guardar el turno en el historial
    historialTurnos.push({
        numero: numTurnoFormato,
        cliente: cliente,
        estado: 'En espera'
    })

    txtTurnoAsignado.value = numTurnoFormato
    txtMensaje.value = 'Turno ' + numTurnoFormato + ' asignado a ' + cliente

    txtCliente.value = ''
    txtCliente.focus()

    fnPresentarListadoTurnos()
    fnActualizarEstadisticas()
})


btnAtenderSiguiente.addEventListener('click', function () {

    if (turnos.length == 0) {
        alert('No hay turnos pendientes en la cola de atencion.')
        txtMensaje.value = 'No hay turnos pendientes en la cola de atencion.'
        txtTurnoAtencion.value = ''
        txtClienteAtencion.value = ''
        return
    }

    const numeroAtendido = numerosTurno[0]
    const clienteAtendido = turnos[0]

    txtTurnoAtencion.value = numeroAtendido
    txtClienteAtencion.value = clienteAtendido
    txtMensaje.value = 'Atendido ' + clienteAtendido + ' - Turno ' + numeroAtendido

    turnosAtendidos++

    // Cambiar el estado del turno atendido
    for (let i = 0; i < historialTurnos.length; i++) {
        if (historialTurnos[i].numero == numeroAtendido) {
            historialTurnos[i].estado = 'Atendido'
        }
    }

    // Eliminar el primer elemento de la cola
    turnos.shift()
    numerosTurno.shift()

    fnPresentarListadoTurnos()
    fnActualizarEstadisticas()
})


btnVerEstadisticas.addEventListener('click', function () {
    fnActualizarEstadisticas()
})


function fnActualizarEstadisticas() {

    const pendientes = turnos.length
    let porcentaje = 0

    if (contadorTurnos > 0) {
        porcentaje = (turnosAtendidos / contadorTurnos) * 100
    }

    txtTurnosTotales.value = contadorTurnos
    txtTurnosAtendidos.value = turnosAtendidos
    txtTurnosPendientes.value = pendientes
    txtPorcentajeAtencion.value = porcentaje.toFixed(2) + '%'

    if (contadorTurnos == 0) {
        txtMensajeJornada.value = 'Sin turnos registrados'
    } else if (pendientes == 0) {
        txtMensajeJornada.value = 'Jornada finalizada'
    } else {
        txtMensajeJornada.value = 'Atencion en proceso'
    }
}


function fnPresentarListadoTurnos() {

    tbTurnosDetalle.innerHTML = ''

    if (historialTurnos.length == 0) {
        tbTurnosDetalle.innerHTML = '<tr><td colspan="3" align="center">Sin turnos registrados</td></tr>'
        return
    }

    // Actualizar el estado de los turnos pendientes
    for (let i = 0; i < historialTurnos.length; i++) {
        if (historialTurnos[i].estado != 'Atendido') {
            if (historialTurnos[i].numero == numerosTurno[0]) {
                historialTurnos[i].estado = 'Siguiente'
            } else {
                historialTurnos[i].estado = 'En espera'
            }
        }
    }

    // Presentar todos los turnos registrados
    for (let i = 0; i < historialTurnos.length; i++) {

        const fila = document.createElement('tr')

        const columna1 = document.createElement('td')
        columna1.textContent = historialTurnos[i].numero

        const columna2 = document.createElement('td')
        columna2.textContent = historialTurnos[i].cliente

        const columna3 = document.createElement('td')
        columna3.textContent = historialTurnos[i].estado

        fila.appendChild(columna1)
        fila.appendChild(columna2)
        fila.appendChild(columna3)

        tbTurnosDetalle.appendChild(fila)
    }
}

// Mostrar los valores iniciales
fnPresentarListadoTurnos()
fnActualizarEstadisticas()
