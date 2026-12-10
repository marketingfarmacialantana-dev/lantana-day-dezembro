/* Marca que o JavaScript está ativo (liga as animações de entrada).
   Fica em arquivo próprio, e não embutido no HTML, para a política de
   segurança (CSP) poder bloquear qualquer script embutido. */
document.documentElement.classList.add('js');
