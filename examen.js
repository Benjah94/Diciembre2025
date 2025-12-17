//1
let estudiantes = ['Benja', 'Victoria', 'Benja', 'Martin', 'Ramiro', 'Ramiro', 'Juan', 'Juan', 'Benja', 'Martin'];
let contadorJuan = 0;
for (let i = 0; i < estudiantes.length; i++) {
    if (estudiantes[i] == 'Juan') {
        contadorJuan++; 
    }
}
console.log("El nombre 'Juan' aparece:", contadorJuan, "veces");

let contadorBenja = 0;
for (let i = 0; i < estudiantes.length; i++) {
    if (estudiantes[i] == 'Benja') {
        contadorBenja++; 
    }
}
console.log("El nombre 'Benja' aparece:", contadorBenja, "veces");

let contadorMartin = 0;
for (let i = 0; i < estudiantes.length; i++) {
    if (estudiantes[i] == 'Martin') {
        contadorMartin++; 
    }
}
console.log("El nombre 'Martin' aparece:", contadorMartin, "veces");

let contadorRamiro = 0;
for (let i = 0; i < estudiantes.length; i++) {
    if (estudiantes[i] == 'Ramiro') {
        contadorRamiro++; 
    }
}
console.log("El nombre 'Ramiro' aparece:", contadorRamiro, "veces");

let contadorVictoria = 0;
for (let i = 0; i < estudiantes.length; i++) {
    if (estudiantes[i] == 'Victoria') {
        contadorVictoria++; 
    }
}
console.log("El nombre 'Victoria' aparece:", contadorVictoria, "veces");

//2

let nombreMascotas = [
    { nombre: 'Juan', 
    edad: '3 Años', 
    raza: 'Labrador'
},
    { nombre: 'Luna', 
    edad: '2 Meses', 
    raza: 'Siames'
},
    { nombre: 'Rocky', 
    edad: '4 Años', 
    raza: 'Bulldog' 
},
    { nombre: 'Messi', 
    edad: '1 Año', 
    raza: 'Husky' 
},
    { nombre: 'Manuel', 
    edad: '5 Meses', 
    raza: 'Golden Retriever' 
}
];


for (let i = 0; i < nombreMascotas.length; i++) {
    console.log("Nombre:", nombreMascotas[i].nombre);
    console.log("Edad:", nombreMascotas[i].edad, "años");
    console.log("Raza:", nombreMascotas[i].raza);
}
