    const input = document.getElementById("archivo");
    const preview = document.getElementById("preview");

    input.addEventListener("change", function(event) {
      const file = event.target.files[0];

      if (!file) {
        return; // Si entra en la condicion significa que no se seleccionó nada.
      }

      // Validar tipo MIME (que sea un archivo de imagen valido)
      
      if (!file.type.startsWith("image/")) {
        alert("Por favor selecciona un archivo de imagen válido.");
        input.value = ""; // limpiar selección
        preview.style.display = "none";
        return;
      }

      // Crear lector
      const reader = new FileReader();
      reader.onload = function(e) {
        preview.src = e.target.result; // asignar la imagen
        preview.style.display = "block"; // mostrarla
      };
      reader.readAsDataURL(file);
    });