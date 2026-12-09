import {
  initializeApp,
  getApps,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getFirestore,
  doc,
  getDoc,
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

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(app);

const tituloEl = document.getElementById('nome-maylon');
const galeriaEl = document.getElementById('galeria-animal');

let fotosGaleriaAtuais = [];
let indiceFotoAtual = 0;

function preencherTexto(id, valor, fallback = 'Não informado') {
  const el = document.getElementById(id);
  if (el) el.textContent = valor ? String(valor) : fallback;
}

function preencherBlocoOpcional(blocoId, spanId, valor) {
  const bloco = document.getElementById(blocoId);
  const span = document.getElementById(spanId);
  const texto = String(valor || '').trim();
  if (!bloco || !span) return;

  if (texto) {
    span.textContent = texto;
    bloco.hidden = false;
  } else {
    bloco.hidden = true;
  }
}

function formatarIdade(idade) {
  const anos = Number(idade || 0);
  if (!anos) return 'Não informada';
  return anos === 1 ? '1 ano' : `${anos} anos`;
}

function formatarPeso(peso) {
  const kg = Number(peso || 0);
  return kg ? `${kg} kg` : 'Não informado';
}

// ==========================================
// LIGHTBOX / EXPANSÃO DE FOTO (ESTILO GOOGLE IMAGENS)
// ==========================================
function garantirLightbox() {
  let modal = document.getElementById('lightbox-patinha');
  if (modal) return modal;

  modal = document.createElement('div');
  modal.id = 'lightbox-patinha';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Visualização ampliada da foto');

  Object.assign(modal.style, {
    position: 'fixed',
    inset: '0',
    backgroundColor: 'rgba(15, 15, 20, 0.88)',
    backdropFilter: 'blur(4px)',
    display: 'none',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: '9999',
    padding: '24px',
  });

  modal.innerHTML = `
    <button type="button" id="lightbox-fechar" aria-label="Fechar foto" style="
      position: fixed;
      top: 18px;
      right: 22px;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: none;
      background: rgba(255, 255, 255, 0.16);
      color: #fff;
      font-size: 26px;
      line-height: 1;
      cursor: pointer;
    ">&times;</button>

    <button type="button" id="lightbox-anterior" aria-label="Foto anterior" style="
      position: fixed;
      left: 18px;
      top: 50%;
      transform: translateY(-50%);
      width: 46px;
      height: 46px;
      border-radius: 50%;
      border: none;
      background: rgba(255, 255, 255, 0.16);
      color: #fff;
      font-size: 26px;
      line-height: 1;
      cursor: pointer;
    ">&#8249;</button>

    <div id="lightbox-conteudo" style="
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      max-width: 92vw;
      max-height: 90vh;
    ">
      <img id="lightbox-img" alt="" style="
        max-width: 90vw;
        max-height: 80vh;
        width: auto;
        height: auto;
        object-fit: contain;
        border-radius: 14px;
        box-shadow: 0 18px 48px rgba(0, 0, 0, 0.55);
        background: #fff;
      " />
      <span id="lightbox-legenda" style="
        color: #f4f4f6;
        font-size: 14px;
        letter-spacing: 0.3px;
      "></span>
    </div>

    <button type="button" id="lightbox-proxima" aria-label="Próxima foto" style="
      position: fixed;
      right: 18px;
      top: 50%;
      transform: translateY(-50%);
      width: 46px;
      height: 46px;
      border-radius: 50%;
      border: none;
      background: rgba(255, 255, 255, 0.16);
      color: #fff;
      font-size: 26px;
      line-height: 1;
      cursor: pointer;
    ">&#8250;</button>
  `;

  document.body.appendChild(modal);

  const btnFechar = modal.querySelector('#lightbox-fechar');
  const btnAnt = modal.querySelector('#lightbox-anterior');
  const btnProx = modal.querySelector('#lightbox-proxima');

  btnFechar.addEventListener('click', fecharLightbox);
  btnAnt.addEventListener('click', (e) => {
    e.stopPropagation();
    navegarLightbox(-1);
  });
  btnProx.addEventListener('click', (e) => {
    e.stopPropagation();
    navegarLightbox(1);
  });

  // Fecha ao clicar no fundo escuro fora da imagem
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      fecharLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (modal.style.display !== 'flex') return;
    if (e.key === 'Escape') fecharLightbox();
    if (e.key === 'ArrowLeft') navegarLightbox(-1);
    if (e.key === 'ArrowRight') navegarLightbox(1);
  });

  return modal;
}

function atualizarLightbox() {
  const modal = garantirLightbox();
  const imgEl = modal.querySelector('#lightbox-img');
  const legendaEl = modal.querySelector('#lightbox-legenda');
  const btnAnt = modal.querySelector('#lightbox-anterior');
  const btnProx = modal.querySelector('#lightbox-proxima');

  const atual = fotosGaleriaAtuais[indiceFotoAtual];
  if (!atual) return;

  imgEl.src = atual.src;
  imgEl.alt = atual.alt || 'Foto ampliada';
  legendaEl.textContent = `${atual.nome} • Foto ${indiceFotoAtual + 1} de ${fotosGaleriaAtuais.length}`;

  const variasFotos = fotosGaleriaAtuais.length > 1;
  btnAnt.style.display = variasFotos ? 'block' : 'none';
  btnProx.style.display = variasFotos ? 'block' : 'none';
}

function abrirLightbox(indice) {
  if (!fotosGaleriaAtuais.length) return;
  indiceFotoAtual =
    ((indice % fotosGaleriaAtuais.length) + fotosGaleriaAtuais.length) %
    fotosGaleriaAtuais.length;

  const modal = garantirLightbox();
  atualizarLightbox();
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function fecharLightbox() {
  const modal = document.getElementById('lightbox-patinha');
  if (!modal) return;
  modal.style.display = 'none';
  document.body.style.overflow = '';
}

function navegarLightbox(passo) {
  if (!fotosGaleriaAtuais.length) return;
  indiceFotoAtual =
    (indiceFotoAtual + passo + fotosGaleriaAtuais.length) %
    fotosGaleriaAtuais.length;
  atualizarLightbox();
}

function preencherGaleria(animal, nome) {
  if (!galeriaEl) return;

  const fotos = (
    Array.isArray(animal.fotos) && animal.fotos.length > 0
      ? animal.fotos
      : [animal.fotoPrincipal]
  ).filter(Boolean);

  fotosGaleriaAtuais = fotos.map((src, idx) => ({
    src,
    nome,
    alt: `${nome} - foto ${idx + 1}`,
  }));

  const figures = galeriaEl.querySelectorAll('figure');

  figures.forEach((figure, index) => {
    const img = figure.querySelector('img');
    if (!img) return;

    if (fotos[index]) {
      img.src = fotos[index];
      img.alt = `${nome} - foto ${index + 1}`;
      img.style.cursor = 'zoom-in';
      figure.style.display = '';

      img.onclick = () => abrirLightbox(index);
    } else {
      img.onclick = null;
      figure.style.display = 'none';
    }
  });
}

function preencherSaude(animal) {
  const saude = animal.saude || {};
  document.querySelectorAll('#lista-cuidados li[data-chave]').forEach((li) => {
    const chave = li.dataset.chave;
    li.classList.toggle('botao-amarelo', Boolean(saude[chave]));
  });
}

function preencherPersonalidade(animal) {
  const listaPers = document.getElementById('lista-personalidade');
  if (!listaPers) return;

  const tracosSalvos = Array.isArray(animal.personalidade)
    ? animal.personalidade.map((t) => String(t).trim().toLowerCase())
    : [];

  const itensExistentes = Array.from(listaPers.querySelectorAll('li'));
  const textosExistentes = itensExistentes.map((li) =>
    li.textContent.trim().toLowerCase(),
  );

  itensExistentes.forEach((li) => {
    const textoItem = li.textContent.trim().toLowerCase();
    li.classList.toggle('botao-amarelo', tracosSalvos.includes(textoItem));
  });

  (Array.isArray(animal.personalidade) ? animal.personalidade : []).forEach(
    (traco) => {
      const limpo = String(traco).trim();
      if (limpo && !textosExistentes.includes(limpo.toLowerCase())) {
        const liExtra = document.createElement('li');
        liExtra.className = 'botao-amarelo';
        liExtra.textContent = limpo;
        listaPers.appendChild(liExtra);
      }
    },
  );
}

function preencherConvivencia(animal) {
  const convivio = animal.convivio || {};
  const mapa = {
    'convive-caes': convivio.sociavelCaes,
    'convive-gatos': convivio.sociavelGatos,
    'docil-criancas': convivio.docilCriancas,
    necessidades: convivio.necessidadesTapeteRua,
    apartamento: convivio.aptoApartamento,
  };

  Object.entries(mapa).forEach(([id, valor]) => {
    const input = document.getElementById(id);
    if (input) input.checked = Boolean(valor);
  });
}

function configurarModalidadeEBotoes(docId, animal, nome) {
  const textoDestino = [
    animal.finalidade,
    animal.modalidade,
    animal.tipo,
    animal.disponibilidade,
    animal.destino,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  const tagAdotar = document.getElementById('tag-adotar');
  const tagApadrinhar = document.getElementById('tag-apadrinhar');
  const tagLarTemp = document.getElementById('tag-lar-temp');
  const botao = document.getElementById('botao');

  [tagAdotar, tagApadrinhar, tagLarTemp].forEach((el) => {
    if (el) el.classList.remove('amarelo');
  });

  const podeAdotar =
    textoDestino.includes('adocao') ||
    textoDestino.includes('adoção') ||
    textoDestino.includes('adot');
  const podeApadrinhar = textoDestino.includes('apadrinh');
  const podeLarTemp =
    textoDestino.includes('lartemporario') ||
    textoDestino.includes('lar tempor') ||
    textoDestino.includes('tempor');

  if (podeAdotar) tagAdotar?.classList.add('amarelo');
  if (podeApadrinhar) tagApadrinhar?.classList.add('amarelo');
  if (podeLarTemp) tagLarTemp?.classList.add('amarelo');

  if (!podeAdotar && !podeApadrinhar && !podeLarTemp) {
    tagAdotar?.classList.add('amarelo');
  }

  let destino = 'InteresseAdoção.html';
  if (podeAdotar) {
    destino = 'InteresseAdoção.html';
  } else if (podeApadrinhar) {
    destino = 'InteresseApadrinhar.html';
  } else if (podeLarTemp) {
    destino = 'InteresseLarTemp.html';
  }

  if (botao) {
    const qs = new URLSearchParams({
      id: docId,
      nome,
      finalidade:
        animal.finalidade ||
        (podeAdotar
          ? 'adocao'
          : podeApadrinhar
            ? 'apadrinhar'
            : 'lartemporario'),
    }).toString();

    botao.href = `./${destino}?${qs}`;
  }
}

async function carregarDetalhes() {
  if (!tituloEl || !galeriaEl) return;

  const blocoDescricao = document.getElementById('bloco-descricao');
  if (blocoDescricao) blocoDescricao.hidden = true;

  const params = new URLSearchParams(window.location.search);
  const docId = params.get('id')?.trim();

  if (!docId) {
    tituloEl.textContent = 'Patinha não encontrada';
    return;
  }

  try {
    const snap = await getDoc(doc(db, 'animais', docId));

    if (!snap.exists()) {
      tituloEl.textContent = 'Cadastro não encontrado';
      return;
    }

    const animal = snap.data();
    const nome = animal.nome || 'Patinha';

    document.title = `${nome} | Patinha Lar`;
    tituloEl.textContent = nome;

    preencherGaleria(animal, nome);

    preencherTexto('detalhe-nome', nome);
    preencherTexto('detalhe-cidade', animal.cidade);
    preencherTexto('detalhe-especie', animal.especie);
    preencherTexto('detalhe-sexo', animal.sexo);
    preencherTexto('detalhe-raca', animal.raca, 'SRD');
    preencherTexto('detalhe-idade', formatarIdade(animal.idade));
    preencherTexto('detalhe-porte', animal.porte);
    preencherTexto('detalhe-peso', formatarPeso(animal.peso));

    preencherBlocoOpcional('bloco-sobre', 'detalhe-sobre', animal.sobre);
    preencherBlocoOpcional('bloco-precisa', 'detalhe-precisa', animal.precisa);

    preencherSaude(animal);
    preencherPersonalidade(animal);
    preencherConvivencia(animal);
    configurarModalidadeEBotoes(snap.id, animal, nome);
  } catch (err) {
    console.error('Erro ao carregar detalhes do animal:', err);
    tituloEl.textContent = 'Erro ao carregar patinha';
  }
}

carregarDetalhes();

