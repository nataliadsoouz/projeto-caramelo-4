
// Utilidades de máscara simples (CPF, CEP, telefone)
function maskCPF(v){ return v.replace(/\D/g,'').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})/,'$1-$2').replace(/(-\d{2})\d+?$/,'$1'); }
function maskCEP(v){ return v.replace(/\D/g,'').replace(/(\d{5})(\d)/,'$1-$2').slice(0,9); }
function maskPhone(v){ v=v.replace(/\D/g,''); if(v.length>10){return v.replace(/^(\d{2})(\d{5})(\d{0,4}).*/,'($1) $2-$3');} return v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/,'($1) $2-$3'); }

document.addEventListener('input', (e)=>{
  if(e.target.id==='cpf') e.target.value = maskCPF(e.target.value);
  if(e.target.id==='cep') e.target.value = maskCEP(e.target.value);
  if(e.target.id==='tel') e.target.value = maskPhone(e.target.value);
});

// ViaCEP (preenche endereço automaticamente se existir os campos)
async function buscaCEP(cep){
  const limpo = cep.replace(/\D/g,'');
  if(limpo.length!==8) return;
  try{
    const r = await fetch(`https://viacep.com.br/ws/${limpo}/json/`);
    const d = await r.json();
    if(d.erro) return;
    const ru = document.getElementById('rua');
    const ba = document.getElementById('bairro');
    const ci = document.getElementById('cidade');
    const uf = document.getElementById('uf');
    if(ru) ru.value = d.logradouro || '';
    if(ba) ba.value = d.bairro || '';
    if(ci) ci.value = d.localidade || '';
    if(uf) uf.value = d.uf || '';
  }catch(e){ console.warn('ViaCEP falhou', e); }
}
document.addEventListener('change', (e)=>{ if(e.target.id==='cep') buscaCEP(e.target.value); });

// Gráficos em Canvas (pizza, linha, barras) — simples, sem libs
function drawCharts(){
  // Pizza
  const c1 = document.getElementById('graficoPizza'); if(c1){ const ctx=c1.getContext('2d'); const data=[40,25,20,15]; const colors=['#2563eb','#16a34a','#f59e0b','#ef4444']; let start=0; data.forEach((v,i)=>{ const ang=v/100*2*Math.PI; ctx.beginPath(); ctx.moveTo(200,150); ctx.arc(200,150,120,start,start+ang); ctx.closePath(); ctx.fillStyle=colors[i]; ctx.fill(); start+=ang; }); }
  // Linha
  const c2 = document.getElementById('graficoLinha'); if(c2){ const ctx=c2.getContext('2d'); const pts=[5,9,13,20,26,31,40]; ctx.beginPath(); ctx.moveTo(30,260); ctx.strokeStyle='#2563eb'; pts.forEach((v,i)=>{ const x=30+i*50; const y=260-v*5; ctx.lineTo(x,y); }); ctx.stroke(); }
  // Barras
  const c3 = document.getElementById('graficoBarras'); if(c3){ const ctx=c3.getContext('2d'); const ds=[12,18,9,22]; ds.forEach((v,i)=>{ const x=40+i*80; const h=v*6; ctx.fillStyle='#16a34a'; ctx.fillRect(x,260-h,50,h); }); }
}
document.addEventListener('DOMContentLoaded', drawCharts);


// ===============================
// Entrega II – Interações de UI
// ===============================
document.addEventListener('DOMContentLoaded', function(){
  // Menu hambúrguer (mobile)
  var navToggle = document.querySelector('.nav-toggle');
  if(navToggle){
    navToggle.addEventListener('click', function(){
      var isOpen = document.body.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Submenu dropdown acessível
  var submenuButtons = document.querySelectorAll('.submenu-toggle');
  submenuButtons.forEach(function(btn){
    btn.addEventListener('click', function(){
      var li = btn.closest('.has-submenu');
      var isOpen = li.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // Toast simples em formulários com data-feedback="toast"
  var toastForms = document.querySelectorAll('form[data-feedback="toast"]');
  toastForms.forEach(function(form){
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      var toast = document.querySelector('#toast-contato');
      if(toast){
        toast.hidden = false;
        setTimeout(function(){
          toast.hidden = true;
        }, 2800);
      }
    });
  });

  // Comportamento de modais com data-modal-target / data-modal-close
  document.addEventListener('click', function(ev){
    var openBtn = ev.target.closest('[data-modal-target]');
    if(openBtn){
      var selector = openBtn.getAttribute('data-modal-target');
      var modal = document.querySelector(selector);
      if(modal){
        modal.hidden = false;
      }
    }

    if(ev.target.matches('[data-modal-close]')){
      var modalToClose = ev.target.closest('.modal');
      if(modalToClose){
        modalToClose.hidden = true;
      }
    }
  });
});


// ===============================
// Entrega III – SPA e Consistência de Formulários
// ===============================

function setupSPA(){
  var container = document.querySelector('[data-spa-container]');
  var template = document.getElementById('spa-template');
  if(!container || !template) return;

  var views = {
    impacto: {
      titulo: 'Impacto do Projeto Caramelo',
      texto: 'O Projeto Caramelo atua no resgate, acolhimento e adoção responsável de animais, além de apoiar famílias em vulnerabilidade social.',
      itens: [
        'Mais de 100 animais resgatados por ano (simulação acadêmica).',
        'Ações mensais de castração solidária.',
        'Parcerias com escolas para educação socioambiental.'
      ]
    },
    agenda: {
      titulo: 'Agenda Caramelo',
      texto: 'Algumas das próximas ações planejadas pela ONG (conteúdo ilustrativo para a disciplina):',
      itens: [
        'Sábado: mutirão de banho e tosa solidária.',
        'Domingo: feira de adoção no parque central.',
        'Próxima semana: roda de conversa sobre guarda responsável.'
      ]
    },
    dicas: {
      titulo: 'Dicas de Adoção Responsável',
      texto: 'Antes de adotar um animal, é importante avaliar rotina, finanças e espaço disponível.',
      itens: [
        'Considere os custos fixos com alimentação e saúde.',
        'Tenha um tutor responsável definido na família.',
        'Lembre-se: adoção é um compromisso de longo prazo.'
      ]
    }
  };

  function renderView(name){
    var data = views[name] || views.impacto;
    container.innerHTML = '';
    var fragment = template.content.cloneNode(true);
    var titleEl = fragment.querySelector('[data-spa-title]');
    var bodyEl = fragment.querySelector('[data-spa-body]');
    var extraEl = fragment.querySelector('[data-spa-extra]');

    if(titleEl) titleEl.textContent = data.titulo;
    if(bodyEl) bodyEl.textContent = data.texto;

    if(extraEl){
      extraEl.innerHTML = '';
      (data.itens || []).forEach(function(texto){
        var li = document.createElement('li');
        li.textContent = texto;
        extraEl.appendChild(li);
      });
    }

    container.appendChild(fragment);
  }

  var buttons = document.querySelectorAll('[data-view]');
  buttons.forEach(function(btn){
    btn.addEventListener('click', function(){
      var name = btn.getAttribute('data-view');
      renderView(name);
      buttons.forEach(function(b){ b.classList.remove('is-active'); });
      btn.classList.add('is-active');
    });
  });

  if(buttons.length){
    buttons[0].click();
  }else{
    renderView('impacto');
  }
}

function addFieldError(field, message){
  var error = document.createElement('p');
  error.className = 'field-error';
  error.textContent = message;
  var container = field.closest('label') || field.parentElement;
  container.appendChild(error);
}

function validarFormularioConsistencia(form){
  var ok = true;

  // remove erros anteriores
  form.querySelectorAll('.field-error').forEach(function(el){
    el.remove();
  });
  var feedback = form.querySelector('.form-feedback');
  if(feedback){ feedback.remove(); }

  // campos obrigatórios
  var requiredFields = form.querySelectorAll('[required]');
  requiredFields.forEach(function(field){
    if(!String(field.value || '').trim()){
      addFieldError(field, 'Este campo é obrigatório.');
      ok = false;
    }
  });

  // e-mail com padrão mínimo
  var email = form.querySelector('input[type="email"], input[name*="email"]');
  if(email && email.value){
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!re.test(email.value.trim())){
      addFieldError(email, 'Digite um e-mail válido (ex: nome@dominio.com).');
      ok = false;
    }
  }

  // CPF com 11 dígitos (se existir)
  var cpf = form.querySelector('#cpf');
  if(cpf && cpf.value){
    var digitsCPF = cpf.value.replace(/\D/g,'');
    if(digitsCPF.length !== 11){
      addFieldError(cpf, 'Informe um CPF com 11 dígitos.');
      ok = false;
    }
  }

  // CEP com 8 dígitos (se existir)
  var cep = form.querySelector('#cep');
  if(cep && cep.value){
    var digitsCEP = cep.value.replace(/\D/g,'');
    if(digitsCEP.length !== 8){
      addFieldError(cep, 'Informe um CEP com 8 dígitos.');
      ok = false;
    }
  }

  // números com min/max respeitados
  form.querySelectorAll('input[type="number"]').forEach(function(field){
    var raw = String(field.value || '').trim();
    if(!raw) return;
    var n = Number(raw);
    if(field.min && n < Number(field.min)){
      addFieldError(field, 'O valor mínimo permitido é ' + field.min + '.');
      ok = false;
    }
    if(field.max && n > Number(field.max)){
      addFieldError(field, 'O valor máximo permitido é ' + field.max + '.');
      ok = false;
    }
  });

  return ok;
}

function setupFormConsistencia(){
  var forms = document.querySelectorAll('form[data-validate="consistencia"]');
  forms.forEach(function(form){
    form.addEventListener('submit', function(ev){
      var valido = validarFormularioConsistencia(form);
      if(!valido){
        ev.preventDefault();
        var feedback = document.createElement('div');
        feedback.className = 'alert alert-error form-feedback';
        feedback.setAttribute('role','alert');
        feedback.textContent = 'Alguns dados precisam ser corrigidos antes do envio. Verifique os campos destacados em vermelho.';
        form.prepend(feedback);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', function(){
  setupSPA();
  setupFormConsistencia();
});


// ===============================
// Entrega IV – Acessibilidade avançada e temas
// ===============================

function setTheme(theme){
  try{
    if(theme){
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('caramelo-theme', theme);
    }else{
      document.documentElement.removeAttribute('data-theme');
      localStorage.removeItem('caramelo-theme');
    }
  }catch(e){}

  // atualiza estado visual dos botões
  var buttons = document.querySelectorAll('[data-theme-toggle]');
  buttons.forEach(function(btn){
    var target = btn.getAttribute('data-theme-toggle');
    var isActive = (theme === 'dark' && target === 'dark') ||
                   (theme === 'high-contrast' && target === 'contrast');
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
}

function restoreThemeFromStorage(){
  var stored = null;
  try{
    stored = localStorage.getItem('caramelo-theme');
  }catch(e){ stored = null; }
  if(stored === 'dark' || stored === 'high-contrast'){
    setTheme(stored);
  }else{
    setTheme(null);
  }
}

function setupThemeToggles(){
  var buttons = document.querySelectorAll('[data-theme-toggle]');
  if(!buttons.length) return;

  buttons.forEach(function(btn){
    btn.addEventListener('click', function(){
      var target = btn.getAttribute('data-theme-toggle'); // dark | contrast
      var current = document.documentElement.getAttribute('data-theme') || '';
      var desired = null;

      if(target === 'dark'){
        desired = (current === 'dark') ? null : 'dark';
      }else if(target === 'contrast'){
        desired = (current === 'high-contrast') ? null : 'high-contrast';
      }
      setTheme(desired);
    });
  });
}

function setupEscapeAccessibility(){
  document.addEventListener('keydown', function(ev){
    if(ev.key !== 'Escape') return;

    // fecha menu mobile se aberto
    if(document.body.classList.contains('nav-open')){
      document.body.classList.remove('nav-open');
      var navToggle = document.querySelector('.nav-toggle');
      if(navToggle){
        navToggle.setAttribute('aria-expanded','false');
      }
    }

    // fecha submenu aberto
    var openSub = document.querySelector('.has-submenu.is-open');
    if(openSub){
      openSub.classList.remove('is-open');
      var btn = openSub.querySelector('.submenu-toggle');
      if(btn){
        btn.setAttribute('aria-expanded','false');
      }
    }

    // fecha modal aberto
    var modal = document.querySelector('.modal:not([hidden])');
    if(modal){
      modal.hidden = true;
    }
  });
}

document.addEventListener('DOMContentLoaded', function(){
  restoreThemeFromStorage();
  setupThemeToggles();
  setupEscapeAccessibility();
});
