abstract class SportovniAktivita {
    constructor(
        protected id: number,
        protected nazev: string,
        protected zakladniMet: number
    ) {}

    public getNazev(): string {
        return this.nazev;
    }

    abstract vypoctiKalorie(vahaUzivatele: number): number;
}

class KardioAktivita extends SportovniAktivita {
    constructor(
        id: number,
        nazev: string,
        zakladniMet: number,
        private dobaTrvaniMinut: number
    ) {
        super(id, nazev, zakladniMet);
    }

    vypoctiKalorie(vahaUzivatele: number): number {
        return Math.round(this.zakladniMet * vahaUzivatele * (this.dobaTrvaniMinut / 60));
    }
}

class SilovaAktivita extends SportovniAktivita {
    constructor(
        id: number,
        nazev: string,
        zakladniMet: number,
        private pocetSerii: number,
        private zvednutaVahaKg: number
    ) {
        super(id, nazev, zakladniMet);
    }

    vypoctiKalorie(vahaUzivatele: number): number {
        const zaklad = (this.zakladniMet * vahaUzivatele * 0.4);
        const bonusZaSilu = (this.pocetSerii * this.zvednutaVahaKg * 0.05);
        return Math.round(zaklad + bonusZaSilu);
    }
}

// Ukázka použití
const vahaUzivatele = 80;
const mujSeznam: SportovniAktivita[] = [
    new KardioAktivita(1, "Běh", 8.5, 45),
    new SilovaAktivita(2, "Mrtvý tah", 6.0, 10, 80)
];

mujSeznam.forEach(akt => {
    console.log(`${akt.getNazev()}: ${akt.vypoctiKalorie(vahaUzivatele)} kcal`);
});