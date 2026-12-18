
var WHATS = "5542999999999";
var money = function(v){ return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0}); };
var $ = function(id){ return document.getElementById(id); };

/* ---------- dados ---------- */
var SPECIALISTS = [
  {id:"rafael", name:"Dr. Rafael Mendes", short:"Dr. Rafael", initials:"RM", cls:"av1", role:"Coluna vertebral",
   bio:"Especialista em coluna com mais de 15 anos de prática. Trata hérnia de disco, escoliose e dor lombar crônica com técnicas minimamente invasivas — e só indica cirurgia quando ela é realmente o melhor caminho.",
   tags:["Hérnia de disco","Dor lombar","Escoliose","Cirurgia minimamente invasiva"],
   years:"15 anos", patients:"12 mil", rating:"4,9★"},
  {id:"camila", name:"Dra. Camila Duarte", short:"Dra. Camila", initials:"CD", cls:"av2", role:"Joelho e medicina do esporte",
   bio:"Cuida de atletas profissionais e de quem só quer voltar a correr sem dor. Referência em reconstrução de ligamento cruzado e lesões de menisco, com retorno ao esporte acompanhado semana a semana.",
   tags:["Ligamento cruzado","Menisco","Artrose de joelho","Medicina do esporte"],
   years:"12 anos", patients:"9 mil", rating:"5,0★"},
  {id:"thiago", name:"Dr. Thiago Lemos", short:"Dr. Thiago", initials:"TL", cls:"av3", role:"Ombro e cotovelo",
   bio:"Especialista em ombro: manguito rotador, luxações e tendinites que não melhoram com fisioterapia comum. Combina artroscopia de precisão com reabilitação guiada por imagem.",
   tags:["Manguito rotador","Luxação de ombro","Tendinite","Artroscopia"],
   years:"11 anos", patients:"8 mil", rating:"4,9★"},
  {id:"marina", name:"Dra. Marina Prado", short:"Dra. Marina", initials:"MP", cls:"av4", role:"Quadril e reabilitação",
   bio:"À frente do centro de reabilitação da ATLAS. Especialista em quadril e em devolver mobilidade a quem convive com artrose — do fortalecimento guiado à prótese robótica, quando necessária.",
   tags:["Artrose de quadril","Prótese robótica","Reabilitação","Dor crônica"],
   years:"14 anos", patients:"13 mil", rating:"4,9★"}
];

var TREATMENTS = [
  {id:"consulta-coluna", cat:"Coluna", name:"Avaliação completa da coluna", price:420, unit:"consulta", time:"50 min", spec:"rafael",
   img:"coluna.jpg", alt:"Coluna vertebral holográfica projetada em azul",
   desc:"Exame físico completo, análise dos seus exames e mapeamento 3D da coluna para encontrar a origem exata da dor.",
   includes:"Inclui: exame clínico, leitura de ressonância/raio-X e plano de tratamento por escrito."},
  {id:"hernia", cat:"Coluna", name:"Tratamento de hérnia de disco", price:680, unit:"sessão", time:"60 min", spec:"rafael",
   img:"ressonancia.jpg", alt:"Aparelho de ressonância magnética em clínica",
   desc:"Procedimento guiado por imagem para aliviar a compressão do nervo, sem cortes e com alta no mesmo dia.",
   includes:"Inclui: procedimento guiado, medicação e retorno de revisão em 7 dias."},
  {id:"consulta-joelho", cat:"Joelho", name:"Consulta de joelho e esporte", price:350, unit:"consulta", time:"40 min", spec:"camila",
   img:"joelho.jpg", alt:"Médico examinando o joelho de um paciente",
   desc:"Avaliação de ligamentos, menisco e cartilagem, com testes de estabilidade e análise do seu gesto esportivo.",
   includes:"Inclui: exame clínico completo e plano de retorno ao esporte."},
  {id:"viscossuplementacao", cat:"Joelho", name:"Viscossuplementação do joelho", price:890, unit:"aplicação", time:"30 min", spec:"camila",
   img:"corrida.jpg", alt:"Atleta correndo em pista escura",
   desc:"Aplicação de ácido hialurônico guiada por ultrassom para lubrificar a articulação e reduzir a dor da artrose.",
   includes:"Inclui: produto, aplicação guiada por ultrassom e orientações pós-procedimento."},
  {id:"consulta-ombro", cat:"Ombro", name:"Avaliação do ombro", price:350, unit:"consulta", time:"40 min", spec:"thiago",
   img:"ombro.webp", alt:"Fisioterapeuta mobilizando o ombro de uma paciente",
   desc:"Diagnóstico de manguito rotador, tendinite e instabilidade, com ultrassom do ombro feito na própria consulta.",
   includes:"Inclui: exame clínico, ultrassom na hora e plano de tratamento."},
  {id:"infiltracao-ombro", cat:"Ombro", name:"Infiltração guiada do ombro", price:620, unit:"sessão", time:"30 min", spec:"thiago",
   img:"clinica.jpg", alt:"Sala de consulta moderna da clínica",
   desc:"Aplicação precisa no ponto da inflamação, guiada por imagem, para destravar o movimento e aliviar a dor.",
   includes:"Inclui: procedimento guiado, medicação e retorno de revisão."},
  {id:"reabilitacao", cat:"Reabilitação", name:"Fisioterapia ortopédica", price:180, unit:"sessão", time:"50 min", spec:"marina",
   img:"fisioterapia.jpg", alt:"Paciente caminhando entre barras paralelas na reabilitação",
   desc:"Sessões individuais no centro de reabilitação da clínica, com o mesmo plano do seu médico.",
   includes:"Inclui: avaliação funcional, sessão individual e exercícios para casa."},
  {id:"avaliacao-cirurgica", cat:"Reabilitação", name:"Avaliação para cirurgia robótica", price:520, unit:"consulta", time:"60 min", spec:"marina",
   img:"cirurgia.jpg", alt:"Equipe médica operando com braço robótico",
   desc:"Estudo completo do caso para prótese de quadril ou joelho assistida por robô, com simulação 3D do resultado.",
   includes:"Inclui: exames de imagem, simulação 3D e orçamento fechado do procedimento."}
];

var TECH = [
  {id:"ressonancia", title:"Ressonância de alta definição", img:"ressonancia.jpg",
   alt:"Paciente entrando em aparelho de ressonância magnética",
   text:"Imagens em alta resolução que mostram cartilagem, ligamentos e nervos com clareza — o diagnóstico certo antes de qualquer decisão.",
   cap:"Diagnóstico antes da decisão", capText:"Nenhum tratamento começa sem imagem de qualidade e leitura do especialista."},
  {id:"robotica", title:"Cirurgia robótica", img:"cirurgia.jpg",
   alt:"Cirurgiões operando com auxílio de braço robótico",
   text:"O braço robótico executa o plano milimétrico desenhado em 3D: cortes menores, menos dor e recuperação mais rápida.",
   cap:"Precisão milimétrica", capText:"Planejamento 3D individual para próteses de quadril e joelho."},
  {id:"mapeamento", title:"Mapeamento 3D da coluna", img:"coluna.jpg",
   alt:"Coluna vertebral holográfica em azul e violeta",
   text:"Sua coluna reconstruída em três dimensões, vértebra por vértebra, para você enxergar exatamente onde está o problema.",
   cap:"Você vê o que a gente vê", capText:"O exame explicado na tela, sem termos difíceis."}
];

var JOURNEY = [
  {step:"Etapa 01", title:"Primeira consulta", img:"clinica.jpg", alt:"Sala de consulta moderna e clara da clínica",
   text:"Você conta onde dói, há quanto tempo e o que já tentou. O especialista examina, testa movimentos e explica as hipóteses em linguagem simples.",
   items:["Escuta sem pressa, consulta de 40 a 50 minutos","Exame físico completo da articulação","Você sai sabendo os próximos passos"]},
  {step:"Etapa 02", title:"Diagnóstico por imagem", img:"ressonancia.jpg", alt:"Aparelho de ressonância magnética",
   text:"Ressonância, raio-X ou ultrassom guiado mostram a causa exata da dor — sem achismo e sem exame desnecessário.",
   items:["Imagem de alta definição no mesmo prédio","Resultado explicado na tela, com você","Mapeamento 3D quando o caso pede"]},
  {step:"Etapa 03", title:"Tratamento personalizado", img:"joelho.jpg", alt:"Médico examinando o joelho de um paciente",
   text:"Do fortalecimento guiado ao procedimento minimamente invasivo: o plano é desenhado para a sua rotina, seu trabalho e seu esporte.",
   items:["Cirurgia só quando é o melhor caminho","Preço fechado antes de começar","Retornos de revisão já agendados"]},
  {step:"Etapa 04", title:"Movimento completo", img:"corrida.jpg", alt:"Atleta correndo em pista escura, em movimento",
   text:"Reabilitação acompanhada semana a semana até você voltar a andar, trabalhar e treinar sem pensar na dor.",
   items:["Fisioterapia integrada ao plano médico","Metas de movimento medidas a cada sessão","Alta só quando você estiver pronto"]}
];

var TESTIMONIALS = [
  {quote:"“Eu não conseguia subir escada sem parar no meio. Três meses depois do tratamento do joelho, voltei a correr 5 km.”",
   who:"Carlos Eduardo, 47 anos", detail:"tratamento de joelho com a Dra. Camila"},
  {quote:"“Convivi seis anos com dor nas costas achando que era normal. Na ATLAS descobriram a causa na primeira consulta.”",
   who:"Fernanda Lima, 39 anos", detail:"coluna com o Dr. Rafael"},
  {quote:"“Depois da prótese de quadril com cirurgia robótica, em 40 dias eu já caminhava sem apoio. Mudou minha vida.”",
   who:"Dona Marta, 68 anos", detail:"quadril com a Dra. Marina"}
];

var TIMES = ["08:00","09:30","11:00","14:00","15:30","17:00","18:30"];

/* ---------- header / menu ---------- */
var header = $("topo"), menu = $("menu"), burger = $("burger");
window.addEventListener("scroll", function(){
  header.classList.toggle("scrolled", window.scrollY > 24);
  var bg = $("heroBg");
  if (bg && window.scrollY < window.innerHeight) bg.style.transform = "translateY(" + (window.scrollY * 0.22) + "px)";
}, {passive:true});
burger.addEventListener("click", function(){
  var open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
menu.addEventListener("click", function(e){ if (e.target.tagName === "A") menu.classList.remove("open"); });

/* marquee: duplica para loop contínuo */
var mq = $("marquee"); mq.innerHTML += mq.innerHTML;

/* ---------- contadores + reveal ---------- */
function animateCount(el){
  var target = +el.getAttribute("data-count"), start = null;
  function tick(ts){
    if (!start) start = ts;
    var p = Math.min((ts - start) / 1400, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll("[data-count]").forEach(animateCount);
    io.unobserve(en.target);
  });
}, {threshold:.18});
document.querySelectorAll(".reveal, .hero-stats").forEach(function(el){ io.observe(el); });

/* parallax do cartão holográfico */
var card = $("scanCard");
if (window.matchMedia("(pointer:fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  card.addEventListener("mousemove", function(e){
    var r = card.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = "perspective(900px) rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 10) + "deg)";
  });
  card.addEventListener("mouseleave", function(){ card.style.transform = ""; });
}

/* ---------- especialistas ---------- */
var currentSpec = SPECIALISTS[0];
function renderSpecList(){
  $("specList").innerHTML = SPECIALISTS.map(function(s){
    return '<button class="spec-btn' + (s.id === currentSpec.id ? " active" : "") + '" data-spec="' + s.id + '" role="tab" aria-selected="' + (s.id === currentSpec.id) + '">' +
      '<span class="avatar ' + s.cls + '" aria-hidden="true">' + s.initials + '</span>' +
      '<span><b>' + s.name + '</b><span>' + s.role + '</span></span>' +
      '<span class="arrow" aria-hidden="true">→</span></button>';
  }).join("");
}
function renderSpecDetail(){
  var s = currentSpec;
  $("specDetail").innerHTML =
    '<span class="avatar ' + s.cls + '" style="width:76px;height:76px;font-size:1.5rem;border-radius:22px;margin-bottom:20px" aria-hidden="true">' + s.initials + '</span>' +
    '<h3>' + s.name + '</h3><p class="spec-role">' + s.role + '</p><p>' + s.bio + '</p>' +
    '<div class="tags">' + s.tags.map(function(t){ return "<span>" + t + "</span>"; }).join("") + '</div>' +
    '<div class="spec-meta"><div><b>' + s.years + '</b><span>de experiência</span></div>' +
    '<div><b>' + s.patients + '</b><span>pacientes atendidos</span></div>' +
    '<div><b>' + s.rating + '</b><span>avaliação média</span></div></div>' +
    '<button class="btn btn-primary" id="specBook" style="width:100%">Agendar com ' + s.short + '</button>';
  $("specBook").addEventListener("click", function(){
    $("fSpec").value = s.id; updateSummary();
    document.querySelector("#agendar").scrollIntoView({behavior:"smooth"});
    toast(s.name + " selecionado(a) no agendamento.");
  });
}
$("specList").addEventListener("click", function(e){
  var btn = e.target.closest("[data-spec]"); if (!btn) return;
  currentSpec = SPECIALISTS.filter(function(s){ return s.id === btn.getAttribute("data-spec"); })[0];
  renderSpecList(); renderSpecDetail();
});
renderSpecList(); renderSpecDetail();

/* ---------- tratamentos ---------- */
var CATS = ["Todos","Coluna","Joelho","Ombro","Reabilitação"];
var currentCat = "Todos";
function renderFilters(){
  $("filters").innerHTML = CATS.map(function(c){
    return '<button class="chip' + (c === currentCat ? " active" : "") + '" data-cat="' + c + '">' + c + '</button>';
  }).join("");
}
function renderCards(){
  var list = TREATMENTS.filter(function(t){ return currentCat === "Todos" || t.cat === currentCat; });
  $("cards").innerHTML = list.map(function(t){
    return '<article class="card"><figure><img src="' + t.img + '" alt="' + t.alt + '" loading="lazy">' +
      '<figcaption>' + t.cat + '</figcaption></figure>' +
      '<div class="card-body"><h3>' + t.name + '</h3><p>' + t.desc + '</p>' +
      '<div class="card-foot"><div class="price"><small>a partir de · ' + t.unit + '</small><b>' + money(t.price) + '</b></div>' +
      '<button class="card-btn" data-detail="' + t.id + '">Detalhes</button></div></div></article>';
  }).join("");
}
$("filters").addEventListener("click", function(e){
  var btn = e.target.closest("[data-cat]"); if (!btn) return;
  currentCat = btn.getAttribute("data-cat"); renderFilters(); renderCards();
});
renderFilters(); renderCards();

/* modal de detalhes */
var modal = $("modal"), modalTreat = null;
function openModal(t){
  modalTreat = t;
  var spec = SPECIALISTS.filter(function(s){ return s.id === t.spec; })[0];
  $("modalImg").src = t.img; $("modalImg").alt = t.alt;
  $("modalCat").textContent = t.cat;
  $("modalTitle").textContent = t.name;
  $("modalText").textContent = t.desc;
  $("modalPrice").textContent = money(t.price);
  $("modalTime").textContent = t.time;
  $("modalSpec").textContent = spec.short;
  $("modalIncludes").textContent = t.includes;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  $("modalClose").focus();
}
function closeModal(){ modal.classList.remove("open"); document.body.style.overflow = ""; }
$("cards").addEventListener("click", function(e){
  var btn = e.target.closest("[data-detail]"); if (!btn) return;
  openModal(TREATMENTS.filter(function(t){ return t.id === btn.getAttribute("data-detail"); })[0]);
});
$("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", function(e){ if (e.target === modal) closeModal(); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeModal(); });
$("modalBook").addEventListener("click", function(){
  if (!modalTreat) return;
  $("fTreat").value = modalTreat.id;
  $("fSpec").value = modalTreat.spec;
  updateSummary(); closeModal();
  document.querySelector("#agendar").scrollIntoView({behavior:"smooth"});
  toast(modalTreat.name + " selecionado no agendamento.");
});

/* ---------- tecnologia ---------- */
var currentTech = TECH[0];
function renderTech(){
  $("techTabs").innerHTML = TECH.map(function(t, i){
    return '<button class="tech-tab' + (t.id === currentTech.id ? " active" : "") + '" data-tech="' + t.id + '">' +
      '<b>' + t.title + '<i>0' + (i + 1) + '</i></b><p>' + t.text + '</p></button>';
  }).join("");
  var img = $("techImg");
  img.style.opacity = 0;
  setTimeout(function(){
    img.src = currentTech.img; img.alt = currentTech.alt;
    img.onload = function(){ img.style.opacity = 1; };
    setTimeout(function(){ img.style.opacity = 1; }, 350);
  }, 180);
  $("techCapTitle").textContent = currentTech.cap;
  $("techCapText").textContent = currentTech.capText;
}
$("techTabs").addEventListener("click", function(e){
  var btn = e.target.closest("[data-tech]"); if (!btn) return;
  currentTech = TECH.filter(function(t){ return t.id === btn.getAttribute("data-tech"); })[0];
  renderTech();
});
renderTech();

/* ---------- jornada ---------- */
var currentStep = 0;
function renderJourney(){
  $("steps").innerHTML = JOURNEY.map(function(j, i){
    return '<button class="step' + (i === currentStep ? " active" : "") + '" data-step="' + i + '">' +
      '<i>0' + (i + 1) + '</i><b>' + j.title + '</b><span>' + j.step + ' de 04</span></button>';
  }).join("");
  var j = JOURNEY[currentStep];
  $("journeyFill").style.width = ((currentStep + 1) / JOURNEY.length * 100) + "%";
  var img = $("journeyImg"); img.src = j.img; img.alt = j.alt;
  $("journeyStep").textContent = j.step;
  $("journeyTitle").textContent = j.title;
  $("journeyText").textContent = j.text;
  $("journeyList").innerHTML = j.items.map(function(it){ return "<li>" + it + "</li>"; }).join("");
}
$("steps").addEventListener("click", function(e){
  var btn = e.target.closest("[data-step]"); if (!btn) return;
  currentStep = +btn.getAttribute("data-step"); renderJourney();
});
renderJourney();

/* ---------- depoimentos ---------- */
var testiIdx = 0, testiTimer = null;
function renderTesti(){
  var t = TESTIMONIALS[testiIdx];
  $("testiQuote").textContent = t.quote;
  $("testiWho").innerHTML = "<b>" + t.who + "</b> · " + t.detail;
  $("testiDots").innerHTML = TESTIMONIALS.map(function(_, i){
    return '<button data-dot="' + i + '" class="' + (i === testiIdx ? "active" : "") + '" aria-label="Depoimento ' + (i + 1) + '"><i></i></button>';
  }).join("");
}
function testiGo(i){
  testiIdx = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
  renderTesti(); restartTesti();
}
function restartTesti(){
  clearInterval(testiTimer);
  testiTimer = setInterval(function(){ testiIdx = (testiIdx + 1) % TESTIMONIALS.length; renderTesti(); }, 6000);
}
$("testiPrev").addEventListener("click", function(){ testiGo(testiIdx - 1); });
$("testiNext").addEventListener("click", function(){ testiGo(testiIdx + 1); });
$("testiDots").addEventListener("click", function(e){
  var btn = e.target.closest("[data-dot]"); if (btn) testiGo(+btn.getAttribute("data-dot"));
});
renderTesti(); restartTesti();

/* ---------- agendamento ---------- */
var selectedTime = "";
$("fSpec").innerHTML = '<option value="">A escolher na clínica</option>' + SPECIALISTS.map(function(s){
  return '<option value="' + s.id + '">' + s.name + ' — ' + s.role + '</option>';
}).join("");
$("fTreat").innerHTML = '<option value="">Ainda não sei / primeira avaliação</option>' + TREATMENTS.map(function(t){
  return '<option value="' + t.id + '">' + t.name + ' — ' + money(t.price) + '</option>';
}).join("");
$("times").innerHTML = TIMES.map(function(t){
  return '<button type="button" class="time" data-time="' + t + '">' + t + '</button>';
}).join("");
var today = new Date(); today.setDate(today.getDate() + 1);
$("fDate").min = today.toISOString().slice(0, 10);

function specById(id){ return SPECIALISTS.filter(function(s){ return s.id === id; })[0]; }
function treatById(id){ return TREATMENTS.filter(function(t){ return t.id === id; })[0]; }
function updateSummary(){
  var s = specById($("fSpec").value), t = treatById($("fTreat").value), d = $("fDate").value;
  $("sumSpec").textContent = s ? s.name : "A escolher";
  $("sumTreat").textContent = t ? t.name : "Primeira avaliação";
  $("sumDate").textContent = d ? new Date(d + "T12:00:00").toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"short"}) : "—";
  $("sumTime").textContent = selectedTime || "—";
  $("sumPrice").textContent = t ? money(t.price) + " / " + t.unit : "—";
}
["fSpec","fTreat","fDate"].forEach(function(id){ $(id).addEventListener("change", updateSummary); });
$("times").addEventListener("click", function(e){
  var btn = e.target.closest("[data-time]"); if (!btn) return;
  selectedTime = btn.getAttribute("data-time");
  document.querySelectorAll(".time").forEach(function(b){ b.classList.toggle("active", b === btn); });
  updateSummary();
});
updateSummary();

var toastTimer = null;
function toast(msg){
  var el = $("toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ el.classList.remove("show"); }, 3400);
}

$("bookForm").addEventListener("submit", function(e){
  e.preventDefault();
  var nome = $("fNome").value.trim(), tel = $("fTel").value.trim();
  if (!nome){ toast("Conta pra gente seu nome para agendar."); $("fNome").focus(); return; }
  if (tel.replace(/\D/g,"").length < 10){ toast("Confira seu WhatsApp com DDD, por favor."); $("fTel").focus(); return; }
  if (!$("fDate").value){ toast("Escolha a data preferida da consulta."); $("fDate").focus(); return; }
  if (!selectedTime){ toast("Escolha um horário para a consulta."); return; }
  var s = specById($("fSpec").value), t = treatById($("fTreat").value);
  var dataFmt = new Date($("fDate").value + "T12:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long"});
  var lines = [
    "Olá! Quero agendar uma consulta na ATLAS Ortopedia.",
    "",
    "Nome: " + nome,
    "Meu WhatsApp: " + tel,
    "Especialista: " + (s ? s.name + " (" + s.role + ")" : "a escolher na clínica"),
    "Tratamento: " + (t ? t.name + " — " + money(t.price) : "primeira avaliação"),
    "Data: " + dataFmt,
    "Horário: " + selectedTime
  ];
  var msg = $("fMsg").value.trim();
  if (msg) lines.push("Onde dói: " + msg);
  window.open("https://wa.me/" + WHATS + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
  toast("Abrindo o WhatsApp com seu agendamento pronto…");
});
