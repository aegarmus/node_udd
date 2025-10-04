/*
Tipos de datos

Primitivo -> Son tipos de datos que tienen su propio prototipo

String -> Cadenas de texto
Number -> Números enteros y decimales (Integer y Floats)
BigInt -> Números grandes más allá del limte de Number que requieren notación cientifica
Bolean -> Verdadero o Falso -> Comparaciones lógicas (Thruthy y Falsy)
Null -> Valor nulo o ausencia de valor -> Caso especial en JS*
Undefined -> Variable no definida, no tiene una referencia
Symbol -> Tipos de datos único e inmutables. Usan para crear identificadores o banderas únicas



Referenciales -> Tipo de dato que solo se reconoce por su referencia en memoria y no necesariamnte por su contenido

Funciones
Objetos


*/
//Strings
const stringSimple = 'un string con comilla simple'
const stringDoble = "un string con comillas dobles"
const templateString = `Aque tengo ${stringSimple} y ${stringDoble}` //Interpolación de String


//Numbers

const numeroEntero = 250
const numeroflotante = 10.565498489

const infinito = Infinity
const notANumber = NaN // Es un valor númerico que indica que un valor evaluado no es un número

const variable = '9'

Number(variable) // NaN

Number.MAX_VALUE
Number.MIN_VALUE

// BigInt
const numeroGrande = 981591951984984984984984984

// Booleanos

const boolean = false

// Thruthy y Falsy

// Falsy -> Son valores que no necesariamente son false pero que JS los puede interpretar como tal
/*
 0
 '' -> String vacío !== ' '
 false 
 null
 undefined
 NaN 
*/

const valorNulo = null



const soyUnSimbolo = Symbol('XH9083')
const string = "XH9083";
const string2 = "XH9083";




console.log('Soy una bandera para que no moleste el IDE')




/* Sugar Sintax -> Azucar Sintactico

class MiClase -> Prototipos

Prototype -> Sting
            Number
            Object -> Array

*/

// Operador Ternario
const pantufla = 2 + 2 

if (pantufla === 4) {
    console.log('Soy un genio')
} else {
    console.log('No se que estoy haciendo con mi vida')
}

pantufla === 4 ? console.log('Soy un genio') : console.log('No se que estoy haciendo con mi vida')




// Spread Operator y Rest Operator

const objeto1 = {
    nombre: 'Juan',
    apellido: 'Adasme',
    edad: 32,
    ocupacion: 'Desarrollador Senior'
}

console.log('Juanito 1', objeto1)


const objeto2 = {...objeto1}

console.log('Juanito 2', objeto2)

objeto2.colorPelo = 'azul'
objeto1.colorPelo = 'Fuccia aterciopelado'

console.log('Juanito 2 con pelo azul', objeto2)
console.log('Juanito 1 con pelo azul', objeto1)


//[ 10, 5, 20, 45 ]

const sumarNumeros = (...numeros) => {
    if (numeros.length <= 1) console.log('Debes tener más de dos numeros para sumar')

    const result = numeros.reduce((acumulador, numero) => {
        acumulador += numero // acumulador = acumulador + numero
        return acumulador
    }, 0)

    console.log(result)
}

sumarNumeros(5, 10, 6)
sumarNumeros(4, 16, 27, 45, 95, 12)