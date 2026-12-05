export const character = {
  name: 'Chase Hudson Perez',
  shortName: 'Chase Hudson',
  age: 25,
  birthday: '16 de agosto de 1982',
  nationality: 'Estados Unidos / Cuba',
  height: '1,88 m',
  hometowns: ['Cienfuegos, Cuba', 'Los Angeles, EUA'],
  carNumber: null,
  palette: { asphalt: '#101113', signal: '#4A79D9', blue: '#034C8C', deepBlue: '#023E73', navy: '#012340', paper: '#F2F2F2' },
  appearance: [
    'Olhos azuis atentos, cabelo loiro curto e quase sempre bagunçado.',
    'Uma cicatriz fina na sobrancelha esquerda e outra, mais extensa, na perna esquerda, marcas do acidente na corrida.',
    'Fora do trabalho: camisa branca, jaqueta de couro vermelha, jeans, botas e acessórios metálicos.',
  ],
  personality: [
    { label: 'Carisma', detail: 'Extrovertido, bem-humorado e rápido nas respostas.' },
    { label: 'Competição', detail: 'Não gosta de perder e confia no próprio instinto.' },
    { label: 'Impulso', detail: 'O pavio curto pode transformar uma provocação em consequência real.' },
    { label: 'Lealdade', detail: 'Protege quem conquistou sua confiança e reage diante de injustiças.' },
    { label: 'Leitura de cenário', detail: 'Raciocínio rápido, estratégia e soluções práticas, também reconhecidos na Trench.' },
    { label: 'Mecânica', detail: 'Aprendeu sozinho; faz boa parte dos ajustes do próprio carro com Tony.' },
  ],
  car: {
    description: 'Projeto pessoal construído e ajustado por Chase e Tony.',
    known: ['Azul como cor predominante', 'Capacete preto com detalhes azuis', 'Modificações feitas em parte pelo próprio Chase'],
    unspecified: ['Número de corrida', 'Marca e modelo', 'Motor, potência e demais especificações'],
  },
  relationships: [
    { name: 'Tony Davis', role: 'Amigo e mecânico de confiança', status: 'Confiança de longa data', note: 'Chase leva o carro ao limite; Tony conhece cada ajuste da máquina. Ficou ao lado dele após o acidente.' },
    { name: 'Amélia “Amy” Braun', role: 'Amiga próxima', status: 'Lealdade com broncas', note: 'Inteligente, curiosa e competitiva. Ela e Tony são praticamente irmãos para Chase.' },
    { name: 'Elena Perez', role: 'Mãe · Cienfuegos', status: 'Laço à distância', note: 'Acolhedora e observadora. Chase esconde dela as corridas para poupá-la de preocupação.' },
    { name: 'Robert Hudson', role: 'Pai · Los Angeles', status: 'Confiança e preocupação', note: 'Ensinou Chase a dirigir e despertou nele a paixão por carros; nunca aprovou os rachas.' },
    { name: 'Madison', role: 'Rivalidade no trabalho', status: 'Confiança rompida', note: 'Após anos de provocações, um ato impulsivo de Chase contra o Jeep dela encerrou a carreira dele na Trench.' },
    { name: 'Remi', role: 'Amigo de infância', status: 'Amizade desde a praia', note: 'A competição entre o carrinho elétrico de Chase e o hoverboard de Remi virou uma amizade para a vida.' },
  ],
  timeline: [
    { time: 'Infância', place: 'Cienfuegos → Los Angeles', title: 'Dois lugares que chama de lar', text: 'Vive com Elena em Cuba até os cinco anos; depois se muda para Los Angeles com Robert e mantém as visitas à mãe.' },
    { time: 'Aos 6 anos', place: 'Los Angeles', title: 'Primeiro volante', text: 'Robert lhe dá um carrinho elétrico. Chase inventa corridas enquanto o pai acompanha cada curva.' },
    { time: 'Aos 19 anos', place: 'Los Angeles', title: 'Os rachas entram na história', text: 'Começa como espectador e passa a correr. A paixão por carros ganha outra escala.' },
    { time: 'Quase aos 20', place: 'Pista clandestina', title: 'O acidente', text: 'Uma colisão deixa uma fratura na perna esquerda e a cicatriz na sobrancelha. Tony acompanha a recuperação.' },
    { time: 'Aos 21 anos', place: 'Trench Extraction™', title: 'Duas rotinas', text: 'Forma-se em Administração e assume um cargo de destaque, enquanto o circuito e o projeto do carro continuam.' },
    { time: 'Aos 26 anos', place: 'Trench · junho', title: 'O custo de agir no impulso', text: 'Depois de sabotar o Jeep de Madison, é desligado da empresa onde construiu uma carreira de cinco anos.' },
  ],
  radioLines: [
    { speaker: 'Chase · aos 8 anos', line: '“Um piloto nunca se atrasa.”' },
    { speaker: 'Robert · conselho', line: '“Dirigir era muito mais sobre responsabilidade do que velocidade.”' },
    { speaker: 'Chase · sobre os carrinhos', line: '“É só imaginar.”' },
  ],
  orbit: ['Trench Extraction™', 'Iron Horse™', 'Vento do Oeste', 'La Marea', 'Puerto Viejo', 'Cienfuegos'],
} as const

export type Character = typeof character
