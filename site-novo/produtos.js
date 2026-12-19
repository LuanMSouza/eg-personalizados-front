// ============================================================
//  PRODUTOS DO CATÁLOGO
//  Érika: para adicionar um produto, copie um bloco { ... },
//  cole logo abaixo e troque nome, preço, foto e descrição.
//  Para tirar um produto do site, apague o bloco dele.
//  preco: escreva o número (ex.: 6.00). Se for "sob consulta",
//  deixe preco: null e escreva o texto em precoTexto.
// ============================================================

const CATEGORIAS = ["Caixinhas", "Sacolinhas", "Convites e papelaria", "Lembrancinhas e presentes", "Kits de festa", "Datas especiais"];

const PRODUTOS = [
  // ---------- CAIXINHAS ----------
  { slug: "caixa-milk", nome: "Caixa Milk", categoria: "Caixinhas", preco: 6.00, unidade: "por unidade", foto: "fotos/caixa-milk.jpeg",
    resumo: "A clássica que combina com qualquer tema, em camadas e laço de cetim.",
    inclui: ["Caixa milk personalizada no tema da festa", "Aplique em camadas com efeito 3D", "Laço de cetim"], minimo: "10 unidades" },
  { slug: "caixa-bala", nome: "Caixa Bala", categoria: "Caixinhas", preco: 6.00, unidade: "por unidade", foto: "fotos/caixa-bala.jpeg",
    resumo: "Formato bala, perfeita para doces e para compor a mesa.",
    inclui: ["Caixa bala personalizada no tema da festa", "Aplique em camadas com efeito 3D", "Laço de cetim"], minimo: "10 unidades" },
  { slug: "caixa-meia-bala", nome: "Caixa Meia Bala", categoria: "Caixinhas", preco: 6.00, unidade: "por unidade", foto: "fotos/caixa-meia-bala.jpeg",
    resumo: "Versão menor da caixa bala, ideal para lembrancinha delicada.",
    inclui: ["Caixa meia bala personalizada no tema da festa", "Aplique em camadas com efeito 3D"], minimo: "10 unidades" },
  { slug: "caixa-piramide", nome: "Caixa Pirâmide", categoria: "Caixinhas", preco: 6.00, unidade: "por unidade", foto: "fotos/caixa-piramide.webp",
    resumo: "Formato pirâmide que dá altura e movimento para a mesa.",
    inclui: ["Caixa pirâmide personalizada no tema da festa", "Aplique em camadas com efeito 3D", "Laço de cetim"], minimo: "10 unidades" },
  { slug: "caixa-sushi", nome: "Caixa Sushi", categoria: "Caixinhas", preco: 6.00, unidade: "por unidade", foto: "fotos/caixa-sushi.jpeg",
    resumo: "Baixinha e charmosa, ótima para docinhos e mimos pequenos.",
    inclui: ["Caixa sushi personalizada no tema da festa", "Aplique em camadas com efeito 3D"], minimo: "10 unidades" },
  { slug: "caixa-acrilica-5x5", nome: "Caixa Acrílica 5x5", categoria: "Caixinhas", preco: 7.90, unidade: "por unidade", foto: "fotos/acrilica.jpeg",
    resumo: "Transparente e elegante, o doce aparece dentro da peça.",
    inclui: ["Caixa acrílica 5x5 personalizada", "Adesivo/aplique no tema da festa"], minimo: "10 unidades" },
  { slug: "caixa-acrilica-7x7", nome: "Caixa Acrílica 7x7", categoria: "Caixinhas", preco: 11.90, unidade: "por unidade", foto: "fotos/acrilica.jpeg",
    resumo: "Versão maior da acrílica, para um mimo mais caprichado.",
    inclui: ["Caixa acrílica 7x7 personalizada", "Adesivo/aplique no tema da festa"], minimo: "10 unidades" },

  // ---------- SACOLINHAS ----------
  { slug: "sacolinha-p", nome: "Sacolinha P", categoria: "Sacolinhas", preco: 5.90, unidade: "por unidade", foto: "fotos/sacolinha.jpeg",
    resumo: "Para lembrancinhas pequenas, personalizada no tema.",
    inclui: ["Sacolinha P personalizada no tema da festa", "Nome e idade da criança"], minimo: "10 unidades" },
  { slug: "sacolinha-m", nome: "Sacolinha M", categoria: "Sacolinhas", preco: 6.90, unidade: "por unidade", foto: "fotos/sacolinha.jpeg",
    resumo: "O tamanho mais pedido, cabe o kit de doces e mimos.",
    inclui: ["Sacolinha M personalizada no tema da festa", "Nome e idade da criança"], minimo: "10 unidades" },
  { slug: "sacolinha-g", nome: "Sacolinha G", categoria: "Sacolinhas", preco: 7.90, unidade: "por unidade", foto: "fotos/sacolinha.jpeg",
    resumo: "Para quem quer entregar um mimo maior para cada convidado.",
    inclui: ["Sacolinha G personalizada no tema da festa", "Nome e idade da criança"], minimo: "10 unidades" },

  // ---------- CONVITES E PAPELARIA ----------
  { slug: "convite-livro", nome: "Convite Livro", categoria: "Convites e papelaria", preco: 9.90, unidade: "por unidade", foto: "fotos/convite-livro.jpeg",
    resumo: "O convite que abre como um livrinho e conta a história da festa. O queridinho das mamães.",
    inclui: ["Convite em formato de livro", "História e dados da festa personalizados", "Capa no tema com nome da criança"], minimo: "10 unidades" },
  { slug: "topper-de-bolo-luxo", nome: "Topper de Bolo Luxo", categoria: "Convites e papelaria", preco: 29.90, unidade: "por unidade", foto: "fotos/topper.jpeg",
    resumo: "Em camadas, com nome e idade. Transforma qualquer bolo simples em bolo de festa.",
    inclui: ["Topper em camadas com efeito 3D", "Nome e idade personalizados", "Hastes para fixar no bolo"], minimo: "1 unidade" },
  { slug: "livro-de-colorir-personalizado", nome: "Livro de Colorir Personalizado", categoria: "Convites e papelaria", preco: 49.90, unidade: "por kit", foto: "fotos/livro-colorir.jpeg",
    resumo: "12 desenhos feitos a partir da história e do tema da criança.",
    inclui: ["Livro com 12 desenhos personalizados para colorir", "Capa com nome da criança"], minimo: "1 kit" },
  { slug: "album-de-figurinhas-personalizado", nome: "Álbum de Figurinhas Personalizado", categoria: "Convites e papelaria", preco: 34.90, unidade: "por unidade", foto: "fotos/album-figurinhas.jpeg",
    resumo: "A criança vira figurinha: álbum com 24 figurinhas dela e da família.",
    inclui: ["Álbum personalizado", "24 figurinhas personalizadas"], minimo: "1 unidade" },

  // ---------- LEMBRANCINHAS E PRESENTES ----------
  { slug: "porta-retrato-personalizado", nome: "Porta-Retrato Personalizado", categoria: "Lembrancinhas e presentes", preco: 14.90, unidade: "por unidade", foto: "fotos/porta-retrato.jpeg",
    resumo: "A memória da festa fora da tela do celular, para guardar e presentear.",
    inclui: ["Porta-retrato personalizado no tema", "Foto e frase à escolha"], minimo: "5 unidades" },
  { slug: "cofrinho-personalizado", nome: "Cofrinho Personalizado", categoria: "Lembrancinhas e presentes", preco: 12.90, unidade: "por unidade", foto: "fotos/cofrinho.jpeg",
    resumo: "Lembrancinha útil que a criança continua usando depois da festa.",
    inclui: ["Cofrinho personalizado no tema da festa", "Nome da criança"], minimo: "10 unidades" },
  { slug: "scrapbook-de-memorias", nome: "Scrapbook de Memórias", categoria: "Lembrancinhas e presentes", preco: 79.90, unidade: "por unidade", foto: "fotos/scrapbook.jpeg",
    resumo: "Álbum artesanal para guardar as fotos e histórias mais especiais, com espaço para 50 fotos.",
    inclui: ["Scrapbook artesanal personalizado", "Espaço para 50 fotos"], minimo: "1 unidade" },

  // ---------- KITS DE FESTA (caixinhas mistas, tema único) ----------
  { slug: "kit-celebrar", nome: "Kit Celebrar", categoria: "Kits de festa", preco: 54.90, unidade: "kit fechado", foto: "fotos/kit-caixinhas.jpeg",
    resumo: "Para festas intimistas: 10 caixinhas mistas no tema, prontas para a mesa.",
    inclui: ["10 caixinhas mistas personalizadas", "Tema, nome e idade combinados com você", "Modelos variados para compor a mesa"], minimo: "1 kit" },
  { slug: "kit-comemorar", nome: "Kit Comemorar", categoria: "Kits de festa", preco: 104.90, unidade: "kit fechado", foto: "fotos/kit-caixinhas.jpeg",
    resumo: "20 caixinhas mistas no tema. O tamanho certo para a maioria das festas em casa e no salão.",
    inclui: ["20 caixinhas mistas personalizadas", "Tema, nome e idade combinados com você", "Modelos variados para compor a mesa"], minimo: "1 kit" },
  { slug: "kit-encantar", nome: "Kit Encantar", categoria: "Kits de festa", preco: 149.90, unidade: "kit fechado", foto: "fotos/kit-caixinhas.jpeg",
    resumo: "30 caixinhas mistas no tema, para uma mesa cheia e marcante.",
    inclui: ["30 caixinhas mistas personalizadas", "Tema, nome e idade combinados com você", "Modelos variados para compor a mesa"], minimo: "1 kit" },
  { slug: "kit-festa-dos-sonhos", nome: "Kit Festa dos Sonhos", categoria: "Kits de festa", preco: 239.90, unidade: "kit fechado", foto: "fotos/kit-caixinhas.jpeg",
    resumo: "50 caixinhas mistas no tema, para festa grande sem você precisar pensar em nada.",
    inclui: ["50 caixinhas mistas personalizadas", "Tema, nome e idade combinados com você", "Modelos variados para compor a mesa"], minimo: "1 kit" },
  { slug: "mini-festa-em-casa", nome: "Mini Festa (em casa)", categoria: "Kits de festa", preco: 79.90, unidade: "a partir de, por kit", foto: "fotos/mini-festa.jpeg",
    resumo: "Festa pequena também merece ser especial: kits de mini festa a partir de R$ 79,90 (Sonho, Encanto e Magia).",
    inclui: ["Itens personalizados para uma mini festa completa", "Tema e cores combinados com você", "3 tamanhos de kit para escolher"], minimo: "1 kit" },
  { slug: "kit-festa-na-escola", nome: "Kit Festa na Escola", categoria: "Kits de festa", preco: 7.90, unidade: "por unidade", foto: "fotos/festa-escola.jpeg",
    resumo: "Para comemorar na escolinha com a turminha toda, prático e no tema.",
    inclui: ["Kit individual personalizado para cada criança", "Tema combinado com a família/escola"], minimo: "10 unidades" },

  // ---------- DATAS ESPECIAIS ----------
  { slug: "cesta-dia-dos-namorados", nome: "Cesta Dia dos Namorados", categoria: "Datas especiais", preco: 149.90, unidade: "por unidade", foto: "fotos/cesta-namorados.jpeg",
    resumo: "Presente pronto para surpreender, montado e personalizado à mão.",
    inclui: ["Cesta personalizada montada à mão", "Cartão com a sua mensagem"], minimo: "1 unidade" },
  { slug: "clube-mesversario", nome: "Clube Mesversário", categoria: "Datas especiais", preco: null, precoTexto: "Sob consulta", unidade: "plano de 12 meses", foto: "fotos/mini-festa.jpeg",
    resumo: "Você garante a decoração de todos os mesversários do seu bebê: desconto em todos os kits, brinde todo mês e prioridade na agenda.",
    inclui: ["Kit de mesversário todo mês, no tema que você escolher", "Brinde em todos os meses", "Brinde exclusivo no último mês", "Desconto especial no kit de 1 aninho", "Prioridade na agenda"], minimo: "1 plano" },
  { slug: "video-personalizado", nome: "Vídeo Personalizado", categoria: "Datas especiais", preco: null, precoTexto: "Sob consulta", unidade: "por vídeo", foto: "fotos/hero.webp",
    resumo: "Um vídeo feito só para a pessoa que você quer emocionar. Quem recebe, guarda e compartilha.",
    inclui: ["Vídeo personalizado com nome e mensagem", "Feito sob encomenda para a sua ocasião"], minimo: "1 vídeo" },
];
