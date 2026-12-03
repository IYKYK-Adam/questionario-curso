// Traços medidos pelo teste
const TRACOS = ["teo","ges","hw","edu","sw","dad","seg","red","cri","aut"];

// Cada curso tem pesos (0 a 3) por traço
const CURSOS = [
 {id:"cc", nome:"Ciência da Computação", tipo:"Bacharelado", p:{teo:3,sw:2,dad:1,seg:1},
  desc:"Algoritmos, teoria da computação e pesquisa. Base sólida para qualquer área da tecnologia."},
 {id:"si", nome:"Sistemas de Informação", tipo:"Bacharelado", p:{ges:3,sw:2,dad:2},
  desc:"Tecnologia aplicada à gestão: sistemas empresariais, processos, banco de dados e análise de negócios."},
 {id:"ec", nome:"Engenharia de Computação", tipo:"Bacharelado", p:{hw:3,sw:2,aut:2,red:1},
  desc:"Une hardware e software: sistemas embarcados, eletrônica digital, arquitetura de computadores."},
 {id:"lc", nome:"Licenciatura em Computação", tipo:"Licenciatura", p:{edu:3,sw:1,teo:1},
  desc:"Forma professores de computação para a educação básica, onde ainda há déficit de docentes de tecnologia."},
 {id:"es", nome:"Engenharia de Software", tipo:"Bacharelado", p:{sw:3,ges:1,teo:1},
  desc:"Foco em construir software de qualidade: requisitos, arquitetura, testes e trabalho em equipe."},
 {id:"ads", nome:"Análise e Desenvolvimento de Sistemas", tipo:"Tecnólogo", p:{sw:3,ges:1,cri:1},
  desc:"Curso mais curto e prático, voltado para entrar rápido no mercado desenvolvendo sistemas."},
 {id:"cd", nome:"Ciência de Dados", tipo:"Bacharelado", p:{dad:3,teo:2,sw:1},
  desc:"Estatística, aprendizado de máquina e análise de grandes volumes de dados para apoiar decisões."},
 {id:"ia", nome:"Inteligência Artificial", tipo:"Bacharelado", p:{teo:3,dad:3,sw:1},
  desc:"Redes neurais, visão computacional, linguagem natural e os fundamentos matemáticos da IA."},
 {id:"seg", nome:"Segurança da Informação", tipo:"Tecnólogo/Bacharelado", p:{seg:3,red:2,sw:1},
  desc:"Proteção de sistemas e dados, criptografia, perícia digital e resposta a incidentes."},
 {id:"red", nome:"Redes de Computadores", tipo:"Tecnólogo", p:{red:3,hw:1,seg:1},
  desc:"Projeto, configuração e manutenção de redes, servidores e infraestrutura de internet."},
 {id:"jog", nome:"Jogos Digitais", tipo:"Tecnólogo/Bacharelado", p:{cri:3,sw:2},
  desc:"Programação, arte e design de jogos, com motores gráficos e narrativa interativa."},
 {id:"mid", nome:"Design e Mídias Digitais", tipo:"Bacharelado", p:{cri:3,sw:1,edu:1},
  desc:"Interfaces, experiência do usuário, animação, multimídia e produção de conteúdo digital."},
 {id:"aut", nome:"Engenharia de Controle e Automação", tipo:"Bacharelado", p:{aut:3,hw:3},
  desc:"Robótica, sensores, controle de processos industriais e sistemas inteligentes."},
 {id:"tel", nome:"Engenharia de Telecomunicações", tipo:"Bacharelado", p:{red:3,hw:2,teo:1},
  desc:"Sinais, antenas, redes móveis, fibra óptica e comunicação de dados em larga escala."}
];

// Perguntas: cada opção soma pontos nos traços
const PERGUNTAS = [
 {q:"Em um trabalho em grupo, qual papel você prefere?", o:[
  ["Organizar tarefas, prazos e o andamento do grupo",{ges:2}],
  ["Programar a lógica e resolver os bugs",{sw:2,teo:1}],
  ["Montar, testar e configurar o equipamento",{hw:2,aut:1}],
  ["Explicar o conteúdo e ajudar os colegas a entender",{edu:2}]]},
 {q:"Qual é a sua relação com a matemática?", o:[
  ["Gosto de desafios, demonstrações e raciocínio abstrato",{teo:3}],
  ["Uso quando preciso, de forma prática",{sw:1,ges:1}],
  ["Gosto de estatística, gráficos e padrões nos números",{dad:3}],
  ["Não é meu forte, mas me esforço",{edu:1,cri:1}]]},
 {q:"Qual destes projetos mais te empolga?", o:[
  ["Um sistema para uma empresa controlar vendas e estoque",{ges:2,dad:1}],
  ["Um jogo ou aplicativo visualmente incrível",{cri:2,sw:1}],
  ["Um robô ou dispositivo com sensores",{aut:2,hw:1}],
  ["Uma IA que reconhece imagens ou conversa com pessoas",{teo:1,dad:2}]]},
 {q:"Onde você se imagina trabalhando?", o:[
  ["Em uma empresa, liderando projetos e equipes",{ges:2,sw:1}],
  ["Em um laboratório ou universidade, pesquisando",{teo:2,dad:1}],
  ["Em uma sala de aula, formando novas pessoas",{edu:3}],
  ["Em home office, para clientes do mundo todo",{sw:1,cri:1,seg:1}]]},
 {q:"Um site foi invadido. O que você faria primeiro?", o:[
  ["Investigar como o ataque aconteceu e fechar a brecha",{seg:3}],
  ["Analisar o tráfego e a configuração da rede",{red:2,seg:1}],
  ["Reescrever o código vulnerável",{sw:2}],
  ["Avisar os usuários e organizar a comunicação da crise",{ges:2,edu:1}]]},
 {q:"Qual destes lados criativos mais combina com você?", o:[
  ["Design, cores, animações e interfaces",{cri:3}],
  ["Criar soluções lógicas elegantes",{teo:2,sw:1}],
  ["Criar formas novas de ensinar e aprender",{edu:2,cri:1}],
  ["Criar processos que fazem uma organização funcionar melhor",{ges:2}]]},
 {q:"Como você se sente ao mexer com equipamentos?", o:[
  ["Adoro abrir computadores, soldar e montar circuitos",{hw:3}],
  ["Gosto de cabos, roteadores, Wi-Fi e servidores",{red:3}],
  ["Curto Arduino, sensores e motores",{aut:2,hw:1}],
  ["Prefiro ficar só no software",{sw:2}]]},
 {q:"O que você acha mais interessante em dados?", o:[
  ["Descobrir padrões e fazer previsões",{dad:3}],
  ["Usar os dados para decisões de negócio",{ges:2,dad:1}],
  ["Criar algoritmos para processá-los com eficiência",{teo:2,sw:1}],
  ["Protegê-los contra vazamentos",{seg:2}]]},
 {q:"Como você aprende melhor?", o:[
  ["Lendo, estudando teoria e resolvendo problemas formais",{teo:2}],
  ["Construindo projetos na prática",{sw:2,cri:1}],
  ["Ensinando outras pessoas",{edu:2}],
  ["Fazendo experimentos com equipamentos reais",{hw:1,aut:2}]]},
 {q:"O que pesa mais na sua escolha de carreira?", o:[
  ["Entrar rápido no mercado e crescer em empresas",{sw:1,ges:2}],
  ["Fazer pesquisa, mestrado e doutorado",{teo:2,dad:1}],
  ["Ter impacto social e transformar a educação",{edu:3}],
  ["Trabalhar com tecnologia de ponta e inovação",{aut:1,hw:1,dad:1,teo:1}]]},
 {q:"Qual notícia de tecnologia chamaria mais a sua atenção?", o:[
  ["Nova IA generativa lançada",{dad:2,teo:1}],
  ["Vazamento de milhões de dados de usuários",{seg:3}],
  ["Expansão do 5G e de satélites de internet",{red:2,hw:1}],
  ["Lançamento de um jogo revolucionário",{cri:2,sw:1}]]},
 {q:"Qual é a sua maior força?", o:[
  ["Comunicação e capacidade de organizar pessoas",{edu:1,ges:2}],
  ["Concentração longa para resolver problemas complexos",{sw:1,teo:2}],
  ["Senso estético e criatividade visual",{cri:3}],
  ["Atenção a detalhes técnicos e desconfiança saudável",{hw:1,seg:2}]]}
];

const $ = id => document.getElementById(id);
let atual = 0;
let respostas = []; // índice da opção escolhida por pergunta

function mostrar(id){
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  $(id).classList.add("ativa");
  window.scrollTo({top:0});
}

function renderPergunta(){
  const p = PERGUNTAS[atual];
  $("contador").textContent = `Pergunta ${atual+1} de ${PERGUNTAS.length}`;
  $("progresso").style.width = (atual/PERGUNTAS.length*100) + "%";
  $("pergunta").textContent = p.q;
  $("voltar").disabled = atual === 0;
  const box = $("opcoes");
  box.innerHTML = "";
  p.o.forEach((op,i) => {
    const b = document.createElement("button");
    b.className = "opcao" + (respostas[atual] === i ? " sel" : "");
    b.textContent = op[0];
    b.onclick = () => escolher(i);
    box.appendChild(b);
  });
}

function escolher(i){
  respostas[atual] = i;
  if (atual < PERGUNTAS.length - 1){ atual++; renderPergunta(); }
  else { $("progresso").style.width = "100%"; mostrarResultado(); }
}

function calcular(){
  const u = Object.fromEntries(TRACOS.map(t => [t,0]));
  respostas.forEach((r,qi) => {
    const pts = PERGUNTAS[qi].o[r][1];
    for (const t in pts) u[t] += pts[t];
  });
  const normU = Math.sqrt(TRACOS.reduce((s,t) => s + u[t]**2, 0)) || 1;
  // similaridade por cosseno entre o perfil do usuário e o de cada curso
  return CURSOS.map(c => {
    const normC = Math.sqrt(TRACOS.reduce((s,t) => s + (c.p[t]||0)**2, 0));
    const dot = TRACOS.reduce((s,t) => s + u[t]*(c.p[t]||0), 0);
    return {...c, afin: Math.round(dot/(normU*normC)*100)};
  }).sort((a,b) => b.afin - a.afin);
}

function item(c){
  return `<div class="item"><div class="linha"><span>${c.nome}</span><span>${c.afin}%</span></div>
  <div class="bar"><i style="width:${c.afin}%"></i></div><p>${c.desc}</p></div>`;
}

function mostrarResultado(){
  const r = calcular();
  const top = r[0];
  $("r-titulo").textContent = top.nome;
  $("r-desc").textContent = "Este foi o curso com maior afinidade com as suas respostas.";
  $("r-destaque").innerHTML = `<div class="pct">${top.afin}%</div><div class="nome">de afinidade</div>
    <p>${top.desc}</p><span class="tag">${top.tipo}</span>`;
  $("r-lista").innerHTML = r.slice(1,4).map(item).join("");
  $("r-todos").innerHTML = r.slice(4).map(item).join("");
  mostrar("resultado");
}

$("comecar").onclick = () => { atual = 0; respostas = []; renderPergunta(); mostrar("quiz"); };
$("voltar").onclick = () => { if (atual > 0){ atual--; renderPergunta(); } };
$("refazer").onclick = () => { mostrar("intro"); };
