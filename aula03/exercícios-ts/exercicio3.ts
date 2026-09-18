interface Livro {
	titulo: string
	autor: string
	anoPublicacao: number
}

const livro: Livro = {
	titulo: 'Bananilson',
	autor: 'Bananão da Silva',
	anoPublicacao: 2077
}

function exibirLivro(livro: Livro): void {
	console.log('Título: ' + livro.titulo)
	console.log('Autor: ' + livro.autor)
	console.log('Ano de publicação: ' + livro.anoPublicacao)
}

exibirLivro(livro)
