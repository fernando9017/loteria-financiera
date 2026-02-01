// 🎴 LOTERÍA FINANCIERA MEXICANA
// 54 cartas con temas financieros y crypto

const CARTAS = [
    // === CRYPTO CULTURE ===
    { id: 1, nombre: "EL BITCOIN", emoji: "₿", frase: "El oro digital que todos quieren pero pocos entienden" },
    { id: 2, nombre: "LA BALLENA", emoji: "🐋", frase: "Mueve el mercado con un solo click" },
    { id: 3, nombre: "EL HODLER", emoji: "💎", frase: "Manos de diamante, cartera de papel" },
    { id: 4, nombre: "EL RUG PULL", emoji: "🧹", frase: "Te barren el piso cuando menos lo esperas" },
    { id: 5, nombre: "LA LUNA", emoji: "🌙", frase: "To the moon... o al infierno" },
    { id: 6, nombre: "EL FOMO", emoji: "😰", frase: "Compra caro, vende barato" },
    { id: 7, nombre: "EL FUD", emoji: "😱", frase: "Fear, Uncertainty, y tu Dinero perdido" },
    { id: 8, nombre: "EL SHITCOIN", emoji: "💩", frase: "Huele mal pero todos quieren uno" },
    { id: 9, nombre: "EL PAPER HANDS", emoji: "🧻", frase: "Vende al primer susto" },
    { id: 10, nombre: "EL APE", emoji: "🦍", frase: "Ape in, pray later" },
    
    // === MERCADOS ===
    { id: 11, nombre: "EL TORO", emoji: "🐂", frase: "Bull market: todos somos genios" },
    { id: 12, nombre: "EL OSO", emoji: "🐻", frase: "Bear market: todos somos pendejos" },
    { id: 13, nombre: "EL DIP", emoji: "📉", frase: "Buy the dip... y luego el dip del dip" },
    { id: 14, nombre: "EL ATH", emoji: "🏔️", frase: "All Time High: vende ahora o calla para siempre" },
    { id: 15, nombre: "LA CORRECCIÓN", emoji: "📊", frase: "No es crash, es 'corrección saludable'" },
    { id: 16, nombre: "EL PUMP", emoji: "🚀", frase: "Sube como cohete, cae como piedra" },
    { id: 17, nombre: "EL DUMP", emoji: "🪂", frase: "Cuando ya vendieron todos menos tú" },
    { id: 18, nombre: "LA VOLATILIDAD", emoji: "🎢", frase: "Montaña rusa con tu dinero" },
    
    // === PERSONAJES ===
    { id: 19, nombre: "EL INFLUENCER", emoji: "🤳", frase: "No es consejo financiero... pero dale like" },
    { id: 20, nombre: "EL ANALISTA", emoji: "🧐", frase: "Si sube, lo predije. Si baja, manipulación" },
    { id: 21, nombre: "EL TRADER", emoji: "📱", frase: "Long, short, liquidado" },
    { id: 22, nombre: "LA DOÑA", emoji: "👵", frase: "Guarda tu dinero bajo el colchón" },
    { id: 23, nombre: "EL GODÍNEZ", emoji: "👔", frase: "El que cobra quincena y la mete toda" },
    { id: 24, nombre: "EL DEV", emoji: "👨‍💻", frase: "Deployea y desaparece" },
    { id: 25, nombre: "EL SCAMMER", emoji: "🎭", frase: "Send 1 ETH, receive 0 ETH" },
    { id: 26, nombre: "EL MAXI", emoji: "🔥", frase: "Bitcoin o nada, todo lo demás es shitcoin" },
    
    // === INSTITUCIONES ===
    { id: 27, nombre: "LA FED", emoji: "🏛️", frase: "Imprime dinero, causa inflación, repite" },
    { id: 28, nombre: "BANXICO", emoji: "🇲🇽", frase: "Subiendo tasas desde 2021" },
    { id: 29, nombre: "EL SAT", emoji: "📋", frase: "Te vigila aunque no tengas nada" },
    { id: 30, nombre: "LA AFORE", emoji: "🐢", frase: "Tu retiro: lento pero seguro... quizás" },
    { id: 31, nombre: "EL BANCO", emoji: "🏦", frase: "0.01% de interés, 50% de comisiones" },
    { id: 32, nombre: "LA BOLSA", emoji: "📈", frase: "Donde los sueños se hacen... humo" },
    
    // === CONCEPTOS ===
    { id: 33, nombre: "LA INFLACIÓN", emoji: "🎈", frase: "Tu dinero vale menos cada día" },
    { id: 34, nombre: "EL INTERÉS COMPUESTO", emoji: "🌱", frase: "La octava maravilla... si tienes paciencia" },
    { id: 35, nombre: "LA DEUDA", emoji: "⛓️", frase: "Tarjeta de crédito goes brrr" },
    { id: 36, nombre: "EL APALANCAMIENTO", emoji: "🎰", frase: "100x leverage: rico o rekt" },
    { id: 37, nombre: "LA LIQUIDACIÓN", emoji: "💀", frase: "Your position has been liquidated" },
    { id: 38, nombre: "EL STAKING", emoji: "🥩", frase: "Pon tu crypto a trabajar... o a desaparecer" },
    { id: 39, nombre: "EL GAS", emoji: "⛽", frase: "$500 dólares por mover $50" },
    { id: 40, nombre: "EL SLIPPAGE", emoji: "🍌", frase: "Compraste más caro de lo que pensabas" },
    
    // === MEXICANISMOS ===
    { id: 41, nombre: "EL TANDERO", emoji: "💰", frase: "El OG del DeFi mexicano" },
    { id: 42, nombre: "LA COPERACHA", emoji: "🤝", frase: "Crowdfunding de barrio" },
    { id: 43, nombre: "EL COYOTE", emoji: "🐺", frase: "Tipo de cambio 'especial'" },
    { id: 44, nombre: "LA QUINCENA", emoji: "📅", frase: "Del 1 al 3 millonario, del 4 al 14 jodido" },
    { id: 45, nombre: "EL AGUINALDO", emoji: "🎄", frase: "Un mes de sueldo directo a Liverpool" },
    { id: 46, nombre: "LA TANDA", emoji: "🔄", frase: "Yield farming sin smart contracts" },
    
    // === MEMES ===
    { id: 47, nombre: "EL LAMBO", emoji: "🏎️", frase: "When Lambo? Never, bro" },
    { id: 48, nombre: "EL RAMEN", emoji: "🍜", frase: "Dieta del trader perdedor" },
    { id: 49, nombre: "LA VELA", emoji: "🕯️", frase: "Roja te pone triste, verde te da esperanza" },
    { id: 50, nombre: "EL WOJAK", emoji: "😢", frase: "I should have sold at the top" },
    { id: 51, nombre: "EL PEPE", emoji: "🐸", frase: "Feels good man... hasta que no" },
    { id: 52, nombre: "EL MEME COIN", emoji: "🐕", frase: "Such wow, much pérdida" },
    { id: 53, nombre: "EL NPC", emoji: "🤖", frase: "Buy high, sell low, repeat" },
    { id: 54, nombre: "LA NGMI", emoji: "🪦", frase: "Not Gonna Make It... pero seguimos" }
];

// Export for use
if (typeof module !== 'undefined') {
    module.exports = { CARTAS };
}
