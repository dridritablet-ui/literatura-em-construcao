const MODULES = [
  {
    "n": 1,
    "title": "Introdução à Literatura",
    "period": "fundamentos",
    "topics": [
      "O que é Literatura?",
      "Literatura como manifestação artística e cultural",
      "Funções sociais e estéticas da Literatura",
      "Literatura, sociedade e contexto histórico",
      "Ficção, realidade e representação",
      "Cânone literário, tradição e obras marginalizadas"
    ]
  },
  {
    "n": 2,
    "title": "Linguagem e construção literária",
    "period": "fundamentos",
    "topics": [
      "Linguagem literária e não literária",
      "Denotação e conotação",
      "Subjetividade, ambiguidade e plurissignificação",
      "Intertextualidade e diálogo entre obras",
      "Interdiscursividade e referências culturais",
      "Figuras de linguagem na construção literária"
    ]
  },
  {
    "n": 3,
    "title": "Gêneros literários",
    "period": "fundamentos",
    "topics": [
      "Gênero lírico",
      "Gênero épico e narrativo",
      "Gênero dramático",
      "Gêneros ensaísticos",
      "Subgêneros: romance, conto, novela e crônica",
      "Hibridismo e transformação dos gêneros"
    ]
  },
  {
    "n": 4,
    "title": "Elementos da narrativa",
    "period": "fundamentos",
    "topics": [
      "Enredo e estrutura narrativa",
      "Narrador e foco narrativo",
      "Personagens e caracterização",
      "Tempo cronológico e psicológico",
      "Espaço, ambiente e atmosfera",
      "Discurso direto, indireto e indireto livre"
    ]
  },
  {
    "n": 5,
    "title": "Poesia e análise literária",
    "period": "fundamentos",
    "topics": [
      "Verso, estrofe e poema",
      "Métrica e escansão poética",
      "Ritmo, sonoridade e musicalidade",
      "Rimas e formas poéticas",
      "Eu lírico e construção da voz poética",
      "Metáfora, símbolo e interpretação do poema"
    ]
  },
  {
    "n": 6,
    "title": "Literatura da Antiguidade",
    "period": "mundial",
    "topics": [
      "Literatura oral e tradição mitológica",
      "Literatura mesopotâmica e a Epopeia de Gilgamesh",
      "Literatura da Grécia Antiga",
      "Homero: Ilíada e Odisseia",
      "Tragédia e comédia gregas",
      "Literatura romana: Virgílio, Ovídio e Horácio"
    ]
  },
  {
    "n": 7,
    "title": "Literatura Medieval",
    "period": "mundial",
    "topics": [
      "Contexto cultural da Idade Média",
      "Literatura religiosa e teocentrismo",
      "Cantigas de amor e de amigo",
      "Cantigas de escárnio e maldizer",
      "Novelas de cavalaria",
      "Dante Alighieri e A Divina Comédia"
    ]
  },
  {
    "n": 8,
    "title": "Renascimento e Classicismo",
    "period": "mundial",
    "topics": [
      "Humanismo e antropocentrismo",
      "Renascimento cultural e artístico",
      "Características do Classicismo",
      "Luís de Camões e Os Lusíadas",
      "Sonetos e poesia renascentista",
      "Shakespeare e o teatro elisabetano"
    ]
  },
  {
    "n": 9,
    "title": "Barroco e Neoclassicismo",
    "period": "mundial",
    "topics": [
      "Contexto histórico e Contrarreforma",
      "Conceptismo e cultismo",
      "Metáforas, antíteses e paradoxos barrocos",
      "Gregório de Matos e Padre Antônio Vieira",
      "Arcadismo e racionalismo iluminista",
      "Bocage, Tomás Antônio Gonzaga e Cláudio Manuel da Costa"
    ]
  },
  {
    "n": 10,
    "title": "Romantismo mundial",
    "period": "mundial",
    "topics": [
      "Contexto histórico e características do Romantismo",
      "Romantismo alemão e inglês",
      "Romantismo francês",
      "Romantismo e nacionalismo",
      "Poesia romântica e subjetividade",
      "Romance histórico e romance sentimental"
    ]
  },
  {
    "n": 11,
    "title": "Realismo, Naturalismo e Simbolismo",
    "period": "mundial",
    "topics": [
      "Realismo e crítica à sociedade burguesa",
      "Honoré de Balzac e Gustave Flaubert",
      "Naturalismo e determinismo",
      "Émile Zola e o romance naturalista",
      "Simbolismo e subjetividade",
      "Charles Baudelaire e a poesia moderna"
    ]
  },
  {
    "n": 12,
    "title": "Literatura moderna e contemporânea mundial",
    "period": "mundial",
    "topics": [
      "Vanguardas europeias",
      "Futurismo, Expressionismo, Cubismo e Dadaísmo",
      "Surrealismo e experimentação",
      "Modernismo europeu e James Joyce",
      "Literatura do século XX: guerras e transformações",
      "Literatura contemporânea, pós-modernidade e novas narrativas"
    ]
  },
  {
    "n": 13,
    "title": "Literatura de informação e Barroco brasileiro",
    "period": "brasil",
    "topics": [
      "Contexto colonial e formação da literatura brasileira",
      "Literatura de informação e relatos de viagem",
      "Pero Vaz de Caminha e a Carta",
      "Catequese e literatura jesuítica",
      "Barroco no Brasil",
      "Gregório de Matos e Padre Antônio Vieira no contexto colonial"
    ]
  },
  {
    "n": 14,
    "title": "Arcadismo brasileiro",
    "period": "brasil",
    "topics": [
      "Contexto histórico do século XVIII",
      "Influência do Iluminismo",
      "Bucolismo e idealização da natureza",
      "Tomás Antônio Gonzaga",
      "Cláudio Manuel da Costa",
      "Basílio da Gama e Santa Rita Durão"
    ]
  },
  {
    "n": 15,
    "title": "Romantismo brasileiro",
    "period": "brasil",
    "topics": [
      "Contexto histórico da independência e nacionalismo",
      "Primeira geração: nacionalismo e indianismo",
      "Gonçalves Dias e a idealização indígena",
      "Segunda geração: ultrarromantismo",
      "Terceira geração: poesia social e condoreirismo",
      "Prosa romântica: José de Alencar e Joaquim Manuel de Macedo"
    ]
  },
  {
    "n": 16,
    "title": "Realismo, Naturalismo e Parnasianismo no Brasil",
    "period": "brasil",
    "topics": [
      "Contexto histórico do final do século XIX",
      "Realismo brasileiro e crítica social",
      "Machado de Assis: ironia, narrador e psicologia",
      "Naturalismo brasileiro e Aluísio Azevedo",
      "Parnasianismo e rigor formal",
      "Olavo Bilac, Raimundo Correia e Alberto de Oliveira"
    ]
  },
  {
    "n": 17,
    "title": "Simbolismo e Pré-Modernismo brasileiro",
    "period": "brasil",
    "topics": [
      "Simbolismo: características e contexto",
      "Cruz e Sousa e Alphonsus de Guimaraens",
      "Transição entre o século XIX e o XX",
      "Euclides da Cunha e Os Sertões",
      "Lima Barreto e a crítica social",
      "Monteiro Lobato, Graça Aranha e Augusto dos Anjos"
    ]
  },
  {
    "n": 18,
    "title": "Modernismo brasileiro",
    "period": "brasil",
    "topics": [
      "Contexto histórico e cultural do Modernismo",
      "Semana de Arte Moderna de 1922",
      "Primeira fase: ruptura e experimentação",
      "Mário de Andrade e Oswald de Andrade",
      "Segunda fase: poesia e prosa de 1930",
      "Terceira fase: Guimarães Rosa, Clarice Lispector e João Cabral de Melo Neto"
    ]
  },
  {
    "n": 19,
    "title": "Literatura brasileira contemporânea",
    "period": "brasil",
    "topics": [
      "Literatura brasileira depois de 1960",
      "Poesia marginal e literatura independente",
      "Literatura durante a ditadura militar",
      "Literatura negra e afro-brasileira",
      "Literatura indígena e vozes originárias",
      "Literatura contemporânea: identidade, memória e desigualdade"
    ]
  },
  {
    "n": 20,
    "title": "Literatura portuguesa",
    "period": "lusofona",
    "topics": [
      "Formação da Literatura Portuguesa",
      "Trovadorismo e Humanismo português",
      "Classicismo e Camões",
      "Romantismo e Realismo em Portugal",
      "Eça de Queirós e Fernando Pessoa",
      "Literatura portuguesa contemporânea e José Saramago"
    ]
  },
  {
    "n": 21,
    "title": "Literatura africana e latino-americana",
    "period": "lusofona",
    "topics": [
      "Literatura africana de língua portuguesa",
      "Mia Couto e José Eduardo Agualusa",
      "Literatura afro-diaspórica",
      "Literatura latino-americana e identidade cultural",
      "Realismo mágico e Gabriel García Márquez",
      "Literatura indígena e tradição oral nas Américas"
    ]
  },
  {
    "n": 22,
    "title": "Grandes autores e obras fundamentais",
    "period": "aprofundamento",
    "topics": [
      "Homero, Sófocles e Aristóteles",
      "Dante, Shakespeare e Cervantes",
      "Goethe, Victor Hugo e Dostoiévski",
      "Machado de Assis e Eça de Queirós",
      "Clarice Lispector, Guimarães Rosa e Carlos Drummond de Andrade",
      "Autoras fundamentais: Virginia Woolf, Jane Austen, Carolina Maria de Jesus e Conceição Evaristo"
    ]
  },
  {
    "n": 23,
    "title": "Teoria e crítica literária",
    "period": "aprofundamento",
    "topics": [
      "O que é teoria literária?",
      "Estilística e análise do discurso literário",
      "Formalismo russo e estruturalismo",
      "Crítica sociológica e histórica",
      "Estudos feministas, pós-coloniais e decoloniais",
      "Interpretação, recepção e crítica de obras"
    ]
  },
  {
    "n": 24,
    "title": "Literatura, outras artes e leitura crítica",
    "period": "aprofundamento",
    "topics": [
      "Literatura e Filosofia",
      "Literatura e História",
      "Literatura e Sociologia",
      "Literatura e cinema: adaptações",
      "Literatura, música, teatro e artes visuais",
      "Leitura crítica, comparação de obras e análise literária"
    ]
  }
];
