import { Component, AfterViewInit } from '@angular/core';
import grapesjs from 'grapesjs';

@Component({
  selector: 'app-editor',
  standalone: true,
  templateUrl: './editor.html',
  styleUrl: './editor.css'
})
export class EditorComponent implements AfterViewInit {

  editor: any;

  ngAfterViewInit(): void {

    this.editor = grapesjs.init({

      container: '#gjs',

      height: '100vh',

      storageManager: false,

      fromElement: false,

      blockManager: {
        appendTo: '#blocks'
      }

    });

    this.loadBlocks();
  }

  loadBlocks() {

    const bm = this.editor.BlockManager;

    // TEXTO
    bm.add('text', {
      label: 'Texto',
      category: 'Basic',
      content: `
        <p>Nuevo texto</p>
      `
    });

    // BOTÓN
    bm.add('button', {
      label: 'Botón',
      category: 'Basic',
      content: `
        <button class="btn">
          Click aquí
        </button>
      `
    });

    // IMAGEN
    bm.add('image', {
      label: 'Imagen',
      category: 'Basic',
      content: {
        type: 'image',
        src: 'https://picsum.photos/300/200'
      }
    });

    // CARD
    bm.add('card', {
      label: 'Card',
      category: 'Layout',

      content: `
        <div style="
          padding:20px;
          border:1px solid #ccc;
          border-radius:10px;
          width:300px;
        ">

          <h2>Título</h2>

          <p>
            Contenido de la tarjeta
          </p>

          <button>
            Acción
          </button>

        </div>
      `
    });

    // SECCIÓN
    bm.add('section', {

      label: 'Section',

      category: 'Layout',

      content: `
        <section style="
          padding:50px;
          background:#f5f5f5;
        ">

          <h1>Nueva sección</h1>

        </section>
      `
    });

    bm.add('input', {

  label: 'Input',

  category: 'Forms',

  content: `
    <input
      type="text"
      placeholder="Escribe aquí"
      style="
        padding:10px;
        width:100%;
        border:1px solid #ccc;
      "
    />
  `
});

bm.add('textarea', {

  label: 'Textarea',

  category: 'Forms',

  content: `
    <textarea
      rows="4"
      style="
        width:100%;
        padding:10px;
      "
    ></textarea>
  `
});

bm.add('form', {

  label: 'Formulario',

  category: 'Forms',

  content: `
    <form
      style="
        display:flex;
        flex-direction:column;
        gap:10px;
        padding:20px;
      "
    >

      <input type="text" placeholder="Nombre" />

      <input type="email" placeholder="Correo" />

      <button type="submit">
        Enviar
      </button>

    </form>
  `
});

bm.add('navbar', {

  label: 'Navbar',

  category: 'Layout',

  content: `
    <nav style="
      display:flex;
      justify-content:space-between;
      align-items:center;
      padding:20px;
      background:#333;
      color:white;
    ">

      <h2>Logo</h2>

      <div style="display:flex; gap:20px;">

        <a href="#" style="color:white;">
          Inicio
        </a>

        <a href="#" style="color:white;">
          Nosotros
        </a>

        <a href="#" style="color:white;">
          Contacto
        </a>

      </div>

    </nav>
  `
});

bm.add('hero', {

  label: 'Hero',

  category: 'Sections',

  content: `
    <section style="
      height:400px;
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
      background:#f5f5f5;
      text-align:center;
    ">

      <h1>
        Bienvenido
      </h1>

      <p>
        Tu plataforma visual
      </p>

      <button>
        Comenzar
      </button>

    </section>
  `
});

bm.add('table', {

  label: 'Tabla',

  category: 'Data',

  content: `
    <table border="1" cellpadding="10">

      <tr>
        <th>Nombre</th>
        <th>Edad</th>
      </tr>

      <tr>
        <td>Juan</td>
        <td>25</td>
      </tr>

    </table>
  `
});

bm.add('youtube', {

  label: 'YouTube',

  category: 'Media',

  content: `
    <iframe
      width="560"
      height="315"
      src="https://www.youtube.com/embed/dQw4w9WgXcQ"
      frameborder="0"
      allowfullscreen
    ></iframe>
  `
});

bm.add('2-columns', {

  label: '2 Columnas',

  category: 'Layout',

  content: `
    <div style="
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:20px;
    ">

      <div style="
        min-height:200px;
        background:#ddd;
      ">
      </div>

      <div style="
        min-height:200px;
        background:#ccc;
      ">
      </div>

    </div>
  `
});

bm.add('modern-card', {

  label: 'Modern Card',

  category: 'Cards',

  content: `
    <div style="
      width:300px;
      border-radius:15px;
      overflow:hidden;
      box-shadow:0 2px 10px rgba(0,0,0,.2);
      background:white;
    ">

      <img
        src="https://picsum.photos/300/200"
        style="width:100%;"
      />

      <div style="padding:20px;">

        <h2>
          Card
        </h2>

        <p>
          Descripción
        </p>

        <button>
          Ver más
        </button>

      </div>

    </div>
  `
});


  }
  exportHtml() {

  const html = this.editor.getHtml();
  const css = this.editor.getCss();

  console.log(html);
  console.log(css);

}


}