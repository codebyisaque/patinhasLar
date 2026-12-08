// js/script.js

function estaNaPastaPages() {
  return window.location.pathname.includes('/pages/');
}

function obterPrefixoRaiz() {
  return estaNaPastaPages() ? '../' : './';
}

function normalizarCaminhoRelativo(caminho) {
  if (!caminho) return caminho;

  // Ignora URLs externas, protocolos especiais, âncoras e caminhos absolutos
  if (
    /^(https?:\/\/|\/\/|mailto:|tel:|data:|#)/i.test(caminho) ||
    caminho.startsWith('/')
  ) {
    return caminho;
  }

  // Remove ./ ou ../ iniciais para trabalhar com o caminho relativo à raiz do projeto
  const caminhoLimpo = caminho.replace(/^(\.\/|\.\.\/)+/, '');
  const prefixo = obterPrefixoRaiz();

  return `${prefixo}${caminhoLimpo}`;
}

function ajustarCaminhosDoComponente(container) {
  if (!container) return;

  // Ajusta imagens e mídias dentro do componente
  container.querySelectorAll('[src]').forEach((el) => {
    const srcAtual = el.getAttribute('src');
    if (srcAtual) {
      el.setAttribute('src', normalizarCaminhoRelativo(srcAtual));
    }
  });

  // Ajusta links e folhas de estilo dentro do componente
  container.querySelectorAll('[href]').forEach((el) => {
    const hrefAtual = el.getAttribute('href');
    if (hrefAtual) {
      el.setAttribute('href', normalizarCaminhoRelativo(hrefAtual));
    }
  });
}

function destacarMenuAtivo() {
  const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.header .menu-item').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href) return;

    const paginaLink = href.split('/').pop();

    if (paginaLink === paginaAtual) {
      link.classList.add('ativo');
    } else {
      link.classList.remove('ativo');
    }
  });
}

function loadComponent(elementId, componentName) {
  const element = document.getElementById(elementId);
  if (!element) return;

  // Evita refetch desnecessário se o mesmo componente já estiver carregado
  if (element.dataset.loadedComponent === componentName) {
    if (elementId === 'header-placeholder') {
      destacarMenuAtivo();
    }
    return Promise.resolve();
  }

  const basePath = estaNaPastaPages() ? '../components/' : 'components/';
  const filePath = `${basePath}${componentName}`;

  return fetch(filePath)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Não foi possível encontrar o arquivo: ${filePath}`);
      }
      return response.text();
    })
    .then((html) => {
      element.innerHTML = html;
      element.dataset.loadedComponent = componentName;
      ajustarCaminhosDoComponente(element);

      if (elementId === 'header-placeholder') {
        destacarMenuAtivo();
      }
    })
    .catch((error) => {
      console.error('Erro ao carregar componente:', error);
    });
}

document.addEventListener('DOMContentLoaded', () => {
  // Carrega o footer e o header
  loadComponent('footer-placeholder', 'footer.html');

  const usuarioLogado = sessionStorage.getItem('usuarioLogado') === 'true';
  loadComponent(
    'header-placeholder',
    usuarioLogado ? 'headerlogado.html' : 'header.html',
  );

  // Lógica da tela de login
  const email = document.getElementById('email');
  const senha = document.getElementById('senha');
  const botaoEntrar = document.querySelector('.btn-normal');
  const formLogin = botaoEntrar?.closest('form');

  function atualizarHeader() {
    const camposPreenchidos =
      (email?.value.trim().length || 0) > 0 ||
      (senha?.value.trim().length || 0) > 0;
    const logado = sessionStorage.getItem('usuarioLogado') === 'true';

    if (typeof loadComponent === 'function') {
      loadComponent(
        'header-placeholder',
        camposPreenchidos || logado ? 'headerlogado.html' : 'header.html',
      );
    }
  }

  email?.addEventListener('input', atualizarHeader);
  senha?.addEventListener('input', atualizarHeader);

  if (senha && formLogin) {
    formLogin.addEventListener('submit', (evento) => {
      evento.preventDefault();

      if (email?.value.trim() && senha?.value.trim()) {
        sessionStorage.setItem('usuarioLogado', 'true');
        window.location.href = '../index.html'; // <-- aqui!
      } else {
        alert('Preencha o e-mail e a senha para entrar.');
      }
    });
  }

  // Lógica do olho da senha
  const botaoOlhoSenha = document.getElementById('OlhoSenha');
  const iconeOlho = botaoOlhoSenha?.querySelector('i');

  function atualizarExibicao(mostrar) {
    if (!senha) return;

    senha.type = mostrar ? 'text' : 'password';

    if (iconeOlho) {
      iconeOlho.classList.toggle('fa-eye', mostrar);
      iconeOlho.classList.toggle('fa-eye-slash', !mostrar);
    }

    botaoOlhoSenha?.setAttribute(
      'aria-label',
      mostrar ? 'Ocultar senha' : 'Mostrar senha',
    );
  }

  if (senha) {
    atualizarExibicao(senha.type === 'text');
    botaoOlhoSenha?.addEventListener('click', () => {
      atualizarExibicao(senha.type === 'password');
    });
  }
});

// Menu hambúrguer do header carregado dinamicamente
document.addEventListener('click', (event) => {
  const botaoMenu = event.target.closest('.btn-hamburguer');
  const menuPainel = document.querySelector('.menu-painel');
  const botaoAtual = document.querySelector('.btn-hamburguer');

  if (!menuPainel || !botaoAtual) return;

  if (botaoMenu) {
    const aberto = menuPainel.classList.toggle('aberto');
    botaoAtual.setAttribute('aria-expanded', String(aberto));
    botaoAtual.setAttribute(
      'aria-label',
      aberto ? 'Fechar menu' : 'Abrir menu',
    );
    return;
  }

  if (!menuPainel.contains(event.target) || event.target.closest('a')) {
    menuPainel.classList.remove('aberto');
    botaoAtual.setAttribute('aria-expanded', 'false');
    botaoAtual.setAttribute('aria-label', 'Abrir menu');
  }
});

// Dropdown do perfil no header logado
document.addEventListener('click', (event) => {
  const btnPerfil = event.target.closest('#btnPerfil');
  const menuDropdown = document.getElementById('menuDropdown');

  if (!menuDropdown) return;

  if (btnPerfil) {
    menuDropdown.classList.toggle('ativo');
    return;
  }

  if (!menuDropdown.contains(event.target)) {
    menuDropdown.classList.remove('ativo');
  }
});

// Botões da sidebar de filtros na página de adoção
document.addEventListener('click', (event) => {
  const botaoFiltro = event.target.closest('.sidebar-filtros button');

  if (botaoFiltro) {
    botaoFiltro.classList.toggle('ativo');
  }
});

(() => {
  const emailInput = document.getElementById('email');
  const erroEmail = document.getElementById('erroEmail');
  const fromRecuperar = emailInput?.closest('form');

  if (!fromRecuperar || !emailInput || !erroEmail) return;

  const wrapperEmail = emailInput.closest('.input-icone');
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let animacaoGiro = null;
  let timerRedirecionamento = null;

  function limparErro() {
    wrapperEmail?.classList.remove('erro-vazio', 'erro-invalido');
    erroEmail.textContent = '';
    erroEmail.classList.remove('ativo');
  }

  function resetarEstadoEnvio() {
    const statusCarregando = document.getElementById('statusCarregando');
    const iconeCarregando = statusCarregando?.querySelector('i');
    const btnEnviar = document.getElementById('btnEnviar');

    clearTimeout(timerRedirecionamento);
    timerRedirecionamento = null;

    if (animacaoGiro) {
      animacaoGiro.kill();
      animacaoGiro = null;
    }

    if (statusCarregando) {
      statusCarregando.classList.remove('ativo');
      statusCarregando.style.opacity = '';
      statusCarregando.style.transform = '';
    }

    if (iconeCarregando && typeof gsap !== 'undefined') {
      gsap.killTweensOf(iconeCarregando);
      gsap.set(iconeCarregando, { rotation: 0, clearProps: 'transform' });
    }

    if (btnEnviar) {
      btnEnviar.disabled = false;
      btnEnviar.textContent = 'Enviar instruções';
    }
  }

  resetarEstadoEnvio();
  window.addEventListener('pageshow', resetarEstadoEnvio);

  emailInput.addEventListener('input', limparErro);

  fromRecuperar.addEventListener('submit', (evento) => {
    evento.preventDefault();
    limparErro();
    resetarEstadoEnvio();

    const valor = emailInput.value.trim();

    if (!valor) {
      wrapperEmail?.classList.add('erro-vazio');
      emailInput.blur();
      return;
    }

    if (!regexEmail.test(valor)) {
      wrapperEmail?.classList.add('erro-invalido');
      emailInput.blur();
      erroEmail.textContent =
        '! Digite um e-mail válido, como nome@exemplo.com.';
      erroEmail.classList.add('ativo');

      if (typeof gsap !== 'undefined') {
        gsap.fromTo(
          erroEmail,
          { opacity: 0, y: -6 },
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
        );
      }

      return;
    }

    const statusCarregando = document.getElementById('statusCarregando');
    const iconeCarregando = statusCarregando?.querySelector('i');
    const btnEnviar = document.getElementById('btnEnviar');
    const paginaSucesso = './RecuperacaoSenhaSucesso.html';

    if (btnEnviar) {
      btnEnviar.disabled = true;
      btnEnviar.textContent = 'Enviando instruções…';
    }

    if (statusCarregando) {
      statusCarregando.classList.add('ativo');
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(
          statusCarregando,
          { opacity: 0, y: -6 },
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
        );
      }
    }

    if (iconeCarregando && typeof gsap !== 'undefined') {
      animacaoGiro = gsap.to(iconeCarregando, {
        rotation: 360,
        duration: 1,
        repeat: -1,
        ease: 'none',
      });
    }

    timerRedirecionamento = setTimeout(() => {
      if (animacaoGiro) {
        animacaoGiro.kill();
        animacaoGiro = null;
      }
      window.location.href = paginaSucesso;
    }, 2500);
  });
})();
