import { Component, inject } from '@angular/core';
import { AutorService } from '../../services/autor.service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-autor',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './autor.component.html',
  styleUrl: './autor.component.css'
})
export class AutorComponent {

  nombre: any
  descripcion: any
  id: any
  imagen: any
  precio: any
  categoria: any

  servicio = inject(AutorService)
  ruta = inject(ActivatedRoute)


  item: any;

  ngOnInit() {
    this.ruta.params.subscribe(r => {
      console.log(r);

      this.servicio.getProductoID(r['idProducto']).subscribe(p => {
        this.id = p.id
        this.nombre = p.nombre
        this.descripcion = p.descripcion
        this.imagen = p.imagen
        this.precio = p.precio
        this.categoria = p.categoria
      })
    })

  }

  editar(data: any) {
    this.servicio.putProductos(data.value).subscribe()
    window.location.href = ''
  }

}
