// js/script.js
import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyD-leDT4jJ-2U0rRfxFEg0UdA8Nbpn5WNQ',
  authDomain: 'patinha-lar.firebaseapp.com',
  projectId: 'patinha-lar',
  storageBucket: 'patinha-lar.firebasestorage.app',
  messagingSenderId: '99801579184',
  appId: '1:99801579184:web:fefa76edccea79087fc575',
  measurementId: 'G-JVQB8DE2XN',
};

const appFirebase = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const dbFirestore = getFirestore(appFirebase);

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

(() => {
  const nomeInput = document.getElementById('nome');
  const formAnimal = nomeInput?.closest('form');
  if (!formAnimal || !nomeInput) return;

  const btnEnviar = formAnimal.querySelector('.btn-enviar');
  const inputsFotos = [
    document.getElementById('foto1'),
    document.getElementById('foto2'),
    document.getElementById('foto3'),
  ];

  function limparPreviaFoto(input) {
    if (!input) return;
    const label = document.querySelector(`label[for="${input.id}"]`);
    const preview = document.getElementById(`preview-${input.id}`);

    if (label) {
      label.textContent = 'Adicionar foto';
    }

    if (preview) {
      if (preview.dataset.blobUrl) {
        URL.revokeObjectURL(preview.dataset.blobUrl);
        delete preview.dataset.blobUrl;
      }
      preview.removeAttribute('src');
      preview.style.display = 'none';
    }
  }

  inputsFotos.forEach((input) => {
    if (!input) return;
    input.addEventListener('change', () => {
      const label = document.querySelector(`label[for="${input.id}"]`);
      const preview = document.getElementById(`preview-${input.id}`);
      const arquivo = input.files?.[0];

      if (!arquivo) {
        limparPreviaFoto(input);
        return;
      }

      const urlTemporaria = URL.createObjectURL(arquivo);

      if (preview) {
        if (preview.dataset.blobUrl) {
          URL.revokeObjectURL(preview.dataset.blobUrl);
        }
        preview.src = urlTemporaria;
        preview.dataset.blobUrl = urlTemporaria;
        preview.style.display = 'block';
        preview.style.pointerEvents = 'none';
      }

      if (label) {
        label.textContent = arquivo.name;
      }
    });
  });

  async function comprimirImagemParaBase64(
    arquivo,
    maxLargura = 640,
    qualidade = 0.58,
    rotuloFoto = 'foto',
  ) {
    if (!arquivo || arquivo.size === 0) {
      throw new Error(`O arquivo de ${rotuloFoto} está vazio ou indisponível.`);
    }

    function desenharNoCanvas(imgOuBitmap, larguraOrigem, alturaOrigem) {
      let width = larguraOrigem;
      let height = alturaOrigem;

      if (!width || !height) {
        throw new Error(`Dimensões inválidas em ${rotuloFoto}.`);
      }

      if (width > maxLargura) {
        height = Math.round((height * maxLargura) / width);
        width = maxLargura;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Não foi possível inicializar o canvas.');
      }

      ctx.drawImage(imgOuBitmap, 0, 0, width, height);
      if (typeof imgOuBitmap.close === 'function') {
        imgOuBitmap.close();
      }

      return canvas.toDataURL('image/jpeg', qualidade);
    }

    function carregarImagemPorUrl(url, revogarDepois = false) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          try {
            const resultado = desenharNoCanvas(
              img,
              img.naturalWidth || img.width,
              img.naturalHeight || img.height,
            );
            if (revogarDepois) URL.revokeObjectURL(url);
            resolve(resultado);
          } catch (err) {
            if (revogarDepois) URL.revokeObjectURL(url);
            reject(err);
          }
        };
        img.onerror = () => {
          if (revogarDepois) URL.revokeObjectURL(url);
          reject(new Error(`Erro ao carregar a imagem de ${rotuloFoto}.`));
        };
        img.src = url;
      });
    }

    if (typeof createImageBitmap === 'function') {
      try {
        const bitmap = await createImageBitmap(arquivo);
        return desenharNoCanvas(bitmap, bitmap.width, bitmap.height);
      } catch (_) {
      }
    }

    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const leitor = new FileReader();
        leitor.onload = (e) => resolve(String(e.target?.result || ''));
        leitor.onerror = () => reject(new Error('Falha no FileReader'));
        leitor.readAsDataURL(arquivo);
      });

      if (dataUrl && dataUrl.startsWith('data:image')) {
        return await carregarImagemPorUrl(dataUrl, false);
      }
    } catch (_) {
    }

    try {
      const buffer = await arquivo.arrayBuffer();
      const tipo = arquivo.type || 'image/jpeg';
      const blob = new Blob([buffer], { type: tipo });
      const blobUrl = URL.createObjectURL(blob);
      return await carregarImagemPorUrl(blobUrl, true);
    } catch (_) {
      throw new Error(
        `Erro ao ler o arquivo de ${rotuloFoto} (verifique se a foto está salva localmente no aparelho).`,
      );
    }
  }

  function obterFinalidadeSelecionada() {
    const marcado = formAnimal.querySelector('input[name="finalidade"]:checked');
    if (marcado?.value) {
      return marcado.value.trim();
    }

    const opcoes = formAnimal.querySelectorAll('input[name="finalidade"]');
    for (const input of opcoes) {
      const label = formAnimal.querySelector(`label[for="${input.id}"]`);
      if (
        input.checked ||
        label?.classList.contains('ativo') ||
        label?.classList.contains('selecionado')
      ) {
        return input.value.trim();
      }
    }

    return '';
  }

  function coletarDadosFormulario() {
    const nome = nomeInput.value.trim();
    const cidade = document.getElementById('cidade')?.value.trim() || '';
    const especie = formAnimal.querySelector('input[name="especie"]:checked')?.value || '';
    const sexo = formAnimal.querySelector('input[name="sexo"]:checked')?.value || '';
    const idade = Number(document.getElementById('idade')?.value || 0);
    const peso = Number(document.getElementById('peso')?.value || 0);
    const porte = formAnimal.querySelector('input[name="porte"]:checked')?.value || '';
    const finalidade = obterFinalidadeSelecionada();
    const precisa = document.getElementById('precisa')?.value.trim() || '';
    const sobre = document.getElementById('sobre')?.value.trim() || '';
    const descricao = document.getElementById('descricao')?.value.trim() || '';

    const saude = {
      vacinado: Boolean(document.getElementById('vacinado')?.checked),
      vermifugado: Boolean(document.getElementById('vermifugado')?.checked),
      castrado: Boolean(document.getElementById('castrado')?.checked),
      checkupRecente: Boolean(document.getElementById('check-up')?.checked),
      cuidadosEspeciais: Boolean(document.getElementById('cuidados')?.checked),
    };

    const convivio = {
      sociavelCaes: Boolean(document.getElementById('sociavel-caes')?.checked),
      sociavelGatos: Boolean(document.getElementById('sociavel-gatos')?.checked),
      docilCriancas: Boolean(document.getElementById('docil-criancas')?.checked),
      necessidadesTapeteRua: Boolean(document.getElementById('necessidades')?.checked),
      aptoApartamento: Boolean(document.getElementById('apto-apartamento')?.checked),
    };

    const personalidade = Array.from(
      formAnimal.querySelectorAll('.personalidade input[type="checkbox"]:checked'),
    ).map((chk) => chk.value);

    const arquivosFotos = inputsFotos
      .map((input) => input?.files?.[0])
      .filter(Boolean);

    return {
      nome,
      cidade,
      especie,
      sexo,
      idade,
      peso,
      porte,
      finalidade,
      precisa,
      sobre,
      descricao,
      saude,
      convivio,
      personalidade,
      arquivosFotos,
    };
  }

  formAnimal.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dados = coletarDadosFormulario();

    if (!dados.nome || !dados.especie || !dados.finalidade) {
      alert('Preencha pelo menos o nome, a espécie e a finalidade do cadastro.');
      return;
    }

    if (dados.arquivosFotos.length < 3) {
      alert('Selecione as 3 fotos da patinha antes de finalizar o cadastro.');
      return;
    }

    if (typeof dbFirestore === 'undefined' || !dbFirestore) {
      alert('A conexão com o Firestore não foi inicializada.');
      return;
    }

    try {
      if (btnEnviar) {
        btnEnviar.disabled = true;
        btnEnviar.textContent = 'Salvando...';
      }

      const fotos = await Promise.all(
        dados.arquivosFotos.map((arquivo, idx) =>
          comprimirImagemParaBase64(arquivo, 640, 0.58, `foto ${idx + 1}`),
        ),
      );

      await addDoc(collection(dbFirestore, 'animais'), {
        nome: dados.nome,
        cidade: dados.cidade,
        especie: dados.especie,
        sexo: dados.sexo,
        idade: dados.idade,
        peso: dados.peso,
        porte: dados.porte,
        finalidade: dados.finalidade,
        precisa: dados.precisa,
        sobre: dados.sobre,
        descricao: dados.descricao,
        saude: dados.saude,
        convivio: dados.convivio,
        personalidade: dados.personalidade,
        fotos,
        fotoPrincipal: fotos[0],
        disponivel: true,
        criadoEm: serverTimestamp(),
      });

      formAnimal.reset();
      inputsFotos.forEach(limparPreviaFoto);

      window.location.href = './dashboard.html';
    } catch (erro) {
      console.error('Erro ao salvar animal:', erro);
      const detalheErro = erro?.message || erro?.code || String(erro);
      alert(`Não foi possível concluir o cadastro.\nMotivo: ${detalheErro}`);
      if (btnEnviar) {
        btnEnviar.disabled = false;
        btnEnviar.textContent = 'Finalizar Cadastro';
      }
    }
  });
})();

(() => {
  const gridCards = document.querySelector('.grid-cards');
  if (!gridCards) return;

  const LIMITE_PALAVRAS = 80;

  function escaparHtml(texto = '') {
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatarIdade(idade) {
    const anos = Number(idade || 0);
    if (!anos) return 'Idade não informada';
    return anos === 1 ? '1 Ano' : `${anos} Anos`;
  }

  function limitarPalavras(texto, limite = LIMITE_PALAVRAS) {
    const palavras = String(texto || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (palavras.length <= limite) {
      return palavras.join(' ');
    }

    return `${palavras.slice(0, limite).join(' ')}...`;
  }

  function obterLinkDetalhes(animal, docId) {
    const params = new URLSearchParams({
      id: docId,
      nome: animal.nome || '',
    });

    return {
      href: `./paginadetalhes.html?${params.toString()}`,
      textoBotao: 'Ver detalhes',
    };
  }

  function criarCardFirestore(docId, animal) {
    const article = document.createElement('article');
    article.className = 'card-animal card-animal-firestore';

    const fotoSrc =
      animal.fotoPrincipal ||
      (Array.isArray(animal.fotos) && animal.fotos[0]) ||
      '../assets/img/fotosHome/Dara.png';

    const nomeSeguro = escaparHtml(animal.nome || 'Patinha');
    const idadeTexto = escaparHtml(formatarIdade(animal.idade));

    const partesFallback = [
      animal.especie ? `${animal.especie}` : '',
      animal.porte ? `porte ${String(animal.porte).toLowerCase()}` : '',
      animal.cidade ? `em ${animal.cidade}` : '',
    ].filter(Boolean);

    const textoFallback =
      partesFallback.length > 0
        ? `Uma patinha de ${partesFallback.join(', ')} esperando por um lar cheio de carinho.`
        : 'Uma patinha dócil e carinhosa esperando por um novo lar cheio de amor e cuidado.';

    const descricaoBase = String(animal.descricao || textoFallback).trim();
    const resumoLimitado = limitarPalavras(descricaoBase, LIMITE_PALAVRAS);
    const resumoTexto = escaparHtml(resumoLimitado);

    const { href, textoBotao } = obterLinkDetalhes(animal, docId);

    article.innerHTML = `
      <img class="foto-animal" src="${fotoSrc}" alt="Foto de ${nomeSeguro}">
      <h3>${nomeSeguro}</h3>
      <span class="idade">
        <i class="fa-regular fa-calendar-days"></i>
        ${idadeTexto}
      </span>
      <p>${resumoTexto}</p>
      <a href="${href}" class="btn-adotar">
        ${escaparHtml(textoBotao)} <span>→</span>
      </a>
    `;

    return article;
  }

  function atualizarContadorPatinhas() {
    const spanContador = document.querySelector('.pesquisa-container > span');
    if (!spanContador) return;

    const totalCards = gridCards.querySelectorAll('.card-animal').length;
    spanContador.textContent = `${totalCards} patinhas precisando de um lar`;
  }

  async function carregarAnimaisAdocao() {
    if (typeof dbFirestore === 'undefined' || !dbFirestore) {
      console.warn('dbFirestore não está inicializado.');
      return;
    }

    try {
      const snapshot = await getDocs(collection(dbFirestore, 'animais'));

      gridCards
        .querySelectorAll('.card-animal-firestore')
        .forEach((card) => card.remove());

      snapshot.forEach((docSnap) => {
        const dados = docSnap.data();
        if (dados.disponivel === false) return;

        const card = criarCardFirestore(docSnap.id, dados);
        gridCards.appendChild(card);
      });

      atualizarContadorPatinhas();
    } catch (erro) {
      console.error('Erro ao carregar animais na página de adoção:', erro);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', carregarAnimaisAdocao);
  } else {
    carregarAnimaisAdocao();
  }
})();

