function mostrar(id){
  document.querySelectorAll('.contenido').forEach(c => {
    c.style.display = 'none';
  });

  document.getElementById(id).style.display = 'block';
}