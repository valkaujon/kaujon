const botaoMenu = document.querySelector('.botao-menu');
const menuLista = document.querySelector('.menu-lista');

botaoMenu.addEventListener('click', () => {
  menuLista.classList.toggle('active');
});



const linksMenu = document.querySelectorAll('.menu-lista a');
linksMenu.forEach(link => {
  link.addEventListener('click', () => {
    menuLista.classList.remove('active');
  });
});


const botaoVoltarTopo = document.querySelector('.voltar-topo');
botaoVoltarTopo.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

window.addEventListener('scroll', () => {
if (window.scrollY > 200) {
    botaoVoltarTopo.style.display = 'block';
  } else {
    botaoVoltarTopo.style.display = 'none';
  }     
});




const dataAtual = new Date();
const dia = dataAtual.getDate();
const mes = dataAtual.getMonth() + 1;
const ano = dataAtual.getFullYear();
const dataFormatada = `${dia}/${mes}/${ano}`;
document.querySelector('.data-atual').textContent = dataFormatada;

const hora = dataAtual.getHours();
const minutos = dataAtual.getMinutes();
const segundos = dataAtual.getSeconds();
const horaFormatada = `${hora}:${minutos < 10 ? '0' + minutos : minutos}:${segundos < 10 ? '0' + segundos : segundos}`;

document.querySelector('.hora-atual').textContent = horaFormatada;

function atualizarHora() {
  const dataAtual = new Date();
  const hora = dataAtual.getHours();
  const minutos = dataAtual.getMinutes();
  const segundos = dataAtual.getSeconds();

  const horaFormatada = `${hora}:${minutos < 10 ? '0' + minutos : minutos}:${segundos < 10 ? '0' + segundos : segundos}`;

  document.querySelector('.hora-atual').textContent = horaFormatada;
}

setInterval(atualizarHora, 1000);




const imagensBanner = document.querySelectorAll('.banner-imagens img');
let imagemAtual = 0;
function trocarImagem() {
  imagensBanner[imagemAtual].classList.remove('ativa');
  imagemAtual = (imagemAtual + 1) % imagensBanner.length;
  imagensBanner[imagemAtual].classList.add('ativa');
}
setInterval(trocarImagem, 3000);






const curiosidades = [

  // CONSTRUÇÃO CIVIL

  {
    categoria: "CONSTRUÇÃO CIVIL",
    titulo: "A importância da impermeabilização",
    texto: "Uma boa impermeabilização ajuda a prevenir infiltrações e aumenta a durabilidade da construção."
  },

  {
    categoria: "CONSTRUÇÃO CIVIL",
    titulo: "Planejamento faz diferença!",
    texto: "Um planejamento adequado ajuda a reduzir desperdícios e evitar gastos desnecessários na obra."
  },

  {
    categoria: "CONSTRUÇÃO CIVIL",
    titulo: "A cura do concreto",
    texto: "Manter o concreto úmido durante o período de cura ajuda a desenvolver sua resistência."
  },

  {
    categoria: "CONSTRUÇÃO CIVIL",
    titulo: "A importância da fundação",
    texto: "A fundação transmite as cargas da construção para o solo e precisa ser dimensionada corretamente."
  },

  {
    categoria: "CONSTRUÇÃO CIVIL",
    titulo: "Atenção às trincas!",
    texto: "Nem toda trinca tem a mesma causa. Uma avaliação adequada ajuda a identificar possíveis problemas estruturais."
  },

  {
    categoria: "CONSTRUÇÃO CIVIL",
    titulo: "Argamassa e suas aplicações",
    texto: "Existem diferentes tipos de argamassa, desenvolvidos para aplicações específicas, como assentamento e revestimento."
  },

  {
    categoria: "CONSTRUÇÃO CIVIL",
    titulo: "Ventilação dos ambientes",
    texto: "Uma boa ventilação contribui para o conforto térmico e ajuda a reduzir a umidade interna."
  },

  {
    categoria: "CONSTRUÇÃO CIVIL",
    titulo: "Economia na construção",
    texto: "O aproveitamento correto dos materiais ajuda a diminuir desperdícios e melhorar o custo da obra."
  },

  {
    categoria: "CONSTRUÇÃO CIVIL",
    titulo: "Atenção ao telhado",
    texto: "A inclinação e o sistema de drenagem do telhado devem ser adequados ao tipo de cobertura utilizado."
  },

  {
    categoria: "CONSTRUÇÃO CIVIL",
    titulo: "Segurança na obra",
    texto: "O uso adequado de equipamentos de proteção individual ajuda a prevenir acidentes durante os trabalhos."
  },

  // INSTALAÇÕES ELÉTRICAS

  {
    categoria: "INSTALAÇÕES ELÉTRICAS",
    titulo: "A importância do aterramento",
    texto: "O aterramento faz parte das medidas de proteção contra choques elétricos e outras falhas."
  },

  {
    categoria: "INSTALAÇÕES ELÉTRICAS",
    titulo: "Dimensionamento dos condutores",
    texto: "A seção dos cabos deve considerar a corrente, a instalação e outros critérios técnicos aplicáveis."
  },

  {
    categoria: "INSTALAÇÕES ELÉTRICAS",
    titulo: "Disjuntores são essenciais",
    texto: "Os disjuntores protegem os circuitos contra situações de sobrecorrente, quando corretamente especificados."
  },

  {
    categoria: "INSTALAÇÕES ELÉTRICAS",
    titulo: "O perigo das sobrecargas",
    texto: "Ligar muitos equipamentos em um mesmo circuito pode provocar sobrecarga e aquecimento dos condutores."
  },

  {
    categoria: "INSTALAÇÕES ELÉTRICAS",
    titulo: "Proteção contra choques",
    texto: "O dispositivo DR ajuda a proteger pessoas contra determinados tipos de choque elétrico."
  },

  {
    categoria: "INSTALAÇÕES ELÉTRICAS",
    titulo: "Identificação dos condutores",
    texto: "A identificação correta dos condutores facilita a manutenção e ajuda a evitar erros nas instalações."
  },

  {
    categoria: "INSTALAÇÕES ELÉTRICAS",
    titulo: "Atenção às emendas!",
    texto: "Conexões elétricas mal executadas podem provocar aquecimento, mau contato e riscos de incêndio."
  },

  {
    categoria: "INSTALAÇÕES ELÉTRICAS",
    titulo: "Manutenção preventiva",
    texto: "Inspeções periódicas ajudam a identificar sinais de desgaste e problemas nas instalações elétricas."
  },

  {
    categoria: "INSTALAÇÕES ELÉTRICAS",
    titulo: "Circuitos independentes",
    texto: "A divisão adequada dos circuitos facilita a distribuição das cargas e a proteção da instalação."
  },

  {
    categoria: "INSTALAÇÕES ELÉTRICAS",
    titulo: "Segurança em primeiro lugar",
    texto: "Intervenções elétricas devem ser realizadas por profissionais qualificados, com os circuitos devidamente desenergizados e verificados."
  }

];


const categoria = document.querySelector('.categoria');
const titulo = document.querySelector('.titulo-curiosidade');
const texto = document.querySelector('.texto-curiosidade');
const painelConteudo = document.querySelector('.painel-conteudo');

let indiceAtual = 0;


function mostrarCuriosidade() {

  painelConteudo.classList.add('fade-out');

  setTimeout(() => {

    indiceAtual = Math.floor(Math.random() * curiosidades.length);

    categoria.textContent = curiosidades[indiceAtual].categoria;

    titulo.textContent = curiosidades[indiceAtual].titulo;

    texto.textContent = curiosidades[indiceAtual].texto;

    painelConteudo.classList.remove('fade-out');

  }, 400);

}

mostrarCuriosidade();
setInterval(mostrarCuriosidade, 5000);