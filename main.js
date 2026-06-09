let persona = {

    nome : `Nicolas`,
    cognome : `Ressa`,
    età : 31,
    presentazione : function() {
        console.log(`Ciao, sono ${(this.nome)} ${(this.cognome)} ed ho ${(this.età)} anni`);
    }

};

console.log(persona);
persona.presentazione();