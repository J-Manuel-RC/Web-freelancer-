document.getElementById('toggleLista').addEventListener('click', function() {
	const lista = document.getElementById('miLista');
	lista.style.display = (lista.style.display === 'none') ? 'block' : 'none';
});
