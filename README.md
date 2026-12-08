# 🐾 Patinhas Lar

**Patinhas Lar** é uma aplicação web front-end desenvolvida para aumentar a visibilidade de animais disponíveis para adoção ou que precisam de apoio, conectando pessoas interessadas a formas reais de ajuda como **adoção responsável**, **lar temporário** e **apadrinhamento**.

Projeto desenvolvido como trabalho de conclusão do curso **Transforme-se** (realizado pelo **PROA** em parceria com a **Serasa**), com foco no ensino prático de desenvolvimento Front-End.

---

## 🎯 Objetivo do Projeto

- Aumentar a visibilidade de animais resgatados, em busca de adoção ou necessitando de cuidados contínuos.
- Facilitar o acesso e o entendimento sobre como ajudar por meio de **adoção**, **lar temporário** e **apadrinhamento**.
- Consolidar na prática os conhecimentos de estruturação semântica (HTML5), estilização modularizada (CSS3) e interatividade (JavaScript).

---

## ✨ Páginas e Funcionalidades

- **Página Inicial (`index.html`):** apresentação da plataforma, carrossel interativo de pets (*Dara*, *Maylon*, *Nino*) e seções informativas sobre lar temporário e apadrinhamento.
- **Adoção (`adocao.html`) & Detalhes dos Pets (`paginadetalhes.html`):** vitrine de animais disponíveis e páginas individuais com informações detalhadas de cada pet.
- **Como Funciona o Apadrinhamento (`comofuncionaoapadrinhamento.html`):** explicação sobre o apoio contínuo aos animais.
- **Lar Temporário (`lartemporario.html`):** informações sobre o acolhimento provisório de pets resgatados.
- **Envio de Interesse (`InteresseAdoção.html`, `InteresseApadrinhar.html`, `InteresseLarTemp.html`):** fluxos para manifestar interesse em adotar, apadrinhar ou oferecer lar temporário.
- **Cadastro e Autenticação (`cadastroDeUsuario.html`, `login.html`, `RecuperarSenha.html`):** fluxo completo de cadastro, login e recuperação de senha com telas de confirmação.
- **Cadastro de Animal (`cadastrodoanimal.html`):** formulário para registrar novos animais na plataforma.
- **Sobre Nós (`sobreNos.html`) & Parcerias (`parcerias.html`):** apresentação institucional do projeto e empresas/marcas parceiras.
- **Componentes Reutilizáveis (`components/`):** estruturação modular de `header.html`, `headerlogado.html` e `footer.html`.

---

## 🛠️ Tecnologias Utilizadas

[![Minhas Tecnologias](https://skillicons.dev/icons?i=html,css,js)](https://skillicons.dev)

---

## 📁 Estrutura do Projeto

```text
|   index.html
|   README.md
|   
+---.vscode
|       launch.json
|       settings.json
|       
+---assets
|   \---img
|       |   Avatar.svg
|       |   background-sobrenos.jpg
|       |   background.png
|       |   backgroundHome.png
|       |   borda_animais_1408x3813.png
|       |   bxs_home-heart.svg
|       |   bxs_phone-call.svg
|       |   Cadastro com Sucesso.svg
|       |   Casinha-Interesse.svg
|       |   ConfirmaþÒo do envio.svg
|       |   CÔmera.svg
|       |   dog.pagina.doacao.jpg
|       |   Dog.svg
|       |   Ellipse 10.svg
|       |   Ellipse 9.svg
|       |   Frame (1).png
|       |   Frame (2).png
|       |   Frame (3).png
|       |   Frame (4).png
|       |   Frame (5).png
|       |   Frame (6).png
|       |   Frame.png
|       |   game-icons_dog-bowl.svg
|       |   granplus.svg
|       |   griddy-icons_health-cross.svg
|       |   icon_google.svg
|       |   Imagem (1).png
|       |   Imagem (2).png
|       |   imagem-apresentacao.png
|       |   Imagem.png
|       |   Imagem_login.jpg
|       |   Logo.png
|       |   mc.svg
|       |   nutrilus.svg
|       |   oboticario.svg
|       |   pet love.svg
|       |   sanol dog.svg
|       |   unsplash_3Ex793Z3Vx0.svg
|       |   WhatsApp Image 2026-11-16 at 23.02.26.jpg
|       |   ═cone-Interesse.svg
|       |   
|       +---fotosAnimais
|       |       dara1.png
|       |       dara2.jpeg
|       |       dara3.jpeg
|       |       maylon1.jpeg
|       |       maylon2.jpeg
|       |       maylon3.jpeg
|       |       nino1.jpeg
|       |       nino2.jpeg
|       |       nino3.jpeg
|       |       
|       +---fotosHome
|       |       cachorroOculos.png
|       |       CachorroRodinhas.png
|       |       CalendarioIconHome.svg
|       |       coracaoPata.svg
|       |       Dara.png
|       |       iconeCadeira.svg
|       |       maoHome.svg
|       |       Maylon.png
|       |       NINO.png
|       |       Seta.svg
|       |       
|       +---fotosMenuLogado
|       |       Logout.svg
|       |       patinhaMenu.svg
|       |       Perfil.svg
|       |       
|       \---icons
|               +.svg
|               apadrinhe 1.svg
|               apadrinhe 2.svg
|               apartamento.svg
|               apple-touch-icon.png
|               avatarperfil.svg
|               cachorro.svg
|               Cadastro.svg
|               camera.svg
|               casa.svg
|               casacoracao.svg
|               casaestrela.svg
|               casaHome.svg
|               certo.svg
|               coracao.svg
|               coracaoPata.svg
|               cruz.svg
|               CÒes.svg
|               dogHome.svg
|               Facebook.svg
|               favicon-96x96.png
|               favicon.ico
|               favicon.svg
|               femea.svg
|               Filhotes.svg
|               formHome.svg
|               fotoperfil.svg
|               gato.svg
|               Heart.svg
|               Instagram.svg
|               lapis.svg
|               lixo.svg
|               localizacao.svg
|               Logo.svg
|               LogoApenas.svg
|               macho.svg
|               maoHome.svg
|               marley teste 1.avif
|               marley teste 3.webp
|               marley teste 4.webp
|               patinha.svg
|               poteracao.svg
|               setasHome.svg
|               site.webmanifest
|               web-app-manifest-192x192.png
|               web-app-manifest-512x512.png
|               x.svg
|               
+---components
|       footer.html
|       header.html
|       headerlogado.html
|       
+---css
|       adocao.css
|       cadastroanimal.css
|       cadastroDeUsuario.css
|       cadDeUsuarioDois.css
|       comofuncionaoapadrinhamento.css
|       dashboard.css
|       editarperfil.css
|       footerHeader.css
|       InteressesGeral.css
|       lartemporario.css
|       Login&RecuperarSenha.css
|       paginadetalhes.css
|       parcerias.css
|       perfildousuario.css
|       SobreNos.css
|       style.css
|       
+---js
|       script.js
|       
\---pages
        adocao.html
        cadastroDeUsuario.html
        cadastrodoanimal.html
        CadastroSucesso.html
        cadDeUsuarioDois.html
        comofuncionaoapadrinhamento.html
        dashboard.html
        editarperfil.html
        InteresseAdoþÒo.html
        InteresseApadrinhar.html
        InteresseLarTemp.html
        lartemporario.html
        login.html
        paginadetalhes.html
        paginadetalhesDara.html
        paginadetalhesMaylon.html
        paginadetalhesNino.html
        parcerias.html
        perfilatualizado.html
        perfildousuario.html
        RecuperarSenha.html
        RecuperaþÒoSenhaSucesso.html
        sobreNos.html
        
```

---

## 🌐 Acesse o Projeto Online

Você pode visualizar o site funcionando diretamente pelo navegador através do GitHub Pages:

👉 **[Acessar PatinhasLar](https://codebyisaque.github.io/patinhasLar/)**

---

## 🚀 Como Executar Localmente

1. Clone este repositório:
```bash
git clone https://github.com/codebyisaque/patinhasLar.git
```
---

## 🎓 Contexto Acadêmico

Projeto conclusivo desenvolvido durante o programa **Transforme-se** (**PROA** + **Serasa**), voltado à formação prática em desenvolvimento Front-End.

---

## 👥 Autores

- **Isaque** — [GitHub](https://github.com/codebyisaque)
- **Bianca** — [GitHub](https://github.com/biaoliver102)
- **Bruna** — [GitHub](https://github.com/Bruna-Santos-ctrl)
- **Julia** — [GitHub](https://github.com/DevJuliaLopes-lab)
- **Raphael** — [GitHub](https://github.com/DevRaphaSouza)
- **Vinicius** — [GitHub](https://github.com/vinicasablancas-tech)
- **Vitor** — [GitHub](https://github.com/vitorbernardes-tech)
