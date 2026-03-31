// Interface Livro
interface Livro {
  id: number;
  titulo: string;
  autor: string;
  ano: number;
  disponivel: boolean;
}

// Array de livros
const acervo: Livro[] = [];

// Função 1: Adicionar livro
function adicionarLivro(livro: Livro): void {
  acervo.push(livro);
  console.log(`✅ Livro "${livro.titulo}" adicionado com sucesso!`);
}

// Função 2: Listar livros
function listarLivros(): void {
  if (acervo.length === 0) {
    console.log("📚 Nenhum livro cadastrado.");
    return;
  }
  console.log("\n📚 Livros no acervo:");
  acervo.forEach((livro) => {
    const status = livro.disponivel ? "✅ Disponível" : "❌ Emprestado";
    console.log(`[${livro.id}] ${livro.titulo} - ${livro.autor} (${livro.ano}) | ${status}`);
  });
}

// Função 3 (Extra): Emprestar livro
function emprestarLivro(id: number): void {
  const livro = acervo.find((l) => l.id === id);
  if (!livro) {
    console.log(`❌ Livro com id ${id} não encontrado.`);
    return;
  }
  if (!livro.disponivel) {
    console.log(`⚠️ O livro "${livro.titulo}" já está emprestado.`);
    return;
  }
  livro.disponivel = false;
  console.log(`📖 Livro "${livro.titulo}" emprestado com sucesso!`);
}

// Testando o sistema
adicionarLivro({ id: 1, titulo: "A Paciente Silenciosa", autor: "Alex Michaelides", ano: 2019, disponivel: true });
adicionarLivro({ id: 2, titulo: "Verity", autor: "Colleen Hoover", ano: 2018, disponivel: true });
adicionarLivro({ id: 3, titulo: "A Mulher na Janela", autor: "A. J. Finn", ano: 2018, disponivel: true });
adicionarLivro({ id: 4, titulo: "A Mansão da Família Hoppe", autor: "Simone Buchholz", ano: 2020, disponivel: true });

listarLivros();
emprestarLivro(2);
listarLivros();

