import 'dotenv/config'
import { hashPassword } from '../src/lib/cripto'
import { prisma } from '../src/lib/prisma'

const PRODUCTOS = [
  { name: 'Teclado mecánico RGB', slug: 'teclado-mecanico-rgb', price: 8999, stock: 18, imagen: 'https://placehold.co/600x600?text=Teclado+mecanico+RGB' },
  { name: 'Ratón gaming inalámbrico', slug: 'raton-gaming-inalambrico', price: 6499, stock: 24, imagen: 'https://placehold.co/600x600?text=Raton+gaming+inalambrico' },
  { name: 'Auriculares con cancelación de ruido', slug: 'auriculares-cancelacion-ruido', price: 12999, stock: 12, imagen: 'https://placehold.co/600x600?text=Auriculares+cancelacion+ruido' },
  { name: 'Monitor 27" 165 Hz', slug: 'monitor-27-165hz', price: 24999, stock: 9, imagen: 'https://placehold.co/600x600?text=Monitor+27+165Hz' },
  { name: 'Tarjeta gráfica RTX 4060', slug: 'tarjeta-grafica-rtx-4060', price: 32999, stock: 6, imagen: 'https://placehold.co/600x600?text=RTX+4060' },
  { name: 'Procesador Ryzen 5 7600', slug: 'procesador-ryzen-5-7600', price: 21999, stock: 8, imagen: 'https://placehold.co/600x600?text=Ryzen+5+7600' },
  { name: 'Placa base B650', slug: 'placa-base-b650', price: 15999, stock: 10, imagen: 'https://placehold.co/600x600?text=Placa+base+B650' },
  { name: 'Memoria RAM DDR5 16 GB', slug: 'memoria-ram-ddr5-16gb', price: 6999, stock: 30, imagen: 'https://placehold.co/600x600?text=RAM+DDR5+16GB' },
  { name: 'SSD NVMe 1 TB', slug: 'ssd-nvme-1tb', price: 8999, stock: 20, imagen: 'https://placehold.co/600x600?text=SSD+NVMe+1TB' },
  { name: 'Fuente de alimentación 750 W', slug: 'fuente-alimentacion-750w', price: 10999, stock: 14, imagen: 'https://placehold.co/600x600?text=Fuente+750W' },
  { name: 'Torre gaming con cristal templado', slug: 'torre-gaming-cristal-templado', price: 7999, stock: 15, imagen: 'https://placehold.co/600x600?text=Torre+gaming' },
  { name: 'Silla gaming ergonómica', slug: 'silla-gaming-ergonomica', price: 19999, stock: 7, imagen: 'https://placehold.co/600x600?text=Silla+gaming' },
  { name: 'Escritorio gaming 120 cm', slug: 'escritorio-gaming-120cm', price: 14999, stock: 11, imagen: 'https://placehold.co/600x600?text=Escritorio+gaming' },
  { name: 'Mousepad XL extendido', slug: 'mousepad-xl-extendido', price: 2499, stock: 40, imagen: 'https://placehold.co/600x600?text=Mousepad+XL' },
  { name: 'Controlador inalámbrico', slug: 'controlador-inalambrico', price: 5499, stock: 22, imagen: 'https://placehold.co/600x600?text=Controlador+inalambrico' },
  { name: 'Consola portátil gaming', slug: 'consola-portatil-gaming', price: 39999, stock: 5, imagen: 'https://placehold.co/600x600?text=Consola+portatil' },
  { name: 'Juego de mesa estratégico', slug: 'juego-mesa-estrategico', price: 3999, stock: 25, imagen: 'https://placehold.co/600x600?text=Juego+de+mesa' },
  { name: 'Auriculares gaming 7.1', slug: 'auriculares-gaming-7-1', price: 8999, stock: 17, imagen: 'https://placehold.co/600x600?text=Auriculares+gaming+7.1' },
  { name: 'Webcam 1080p con micrófono', slug: 'webcam-1080p-microfono', price: 4999, stock: 28, imagen: 'https://placehold.co/600x600?text=Webcam+1080p' },
  { name: 'Micrófono USB condensador', slug: 'microfono-usb-condensador', price: 7499, stock: 13, imagen: 'https://placehold.co/600x600?text=Microfono+USB' },
  { name: 'Hub USB-C 8 puertos', slug: 'hub-usb-c-8-puertos', price: 3499, stock: 35, imagen: 'https://placehold.co/600x600?text=Hub+USB-C' },
  { name: 'Disco externo SSD 2 TB', slug: 'disco-externo-ssd-2tb', price: 17999, stock: 12, imagen: 'https://placehold.co/600x600?text=Disco+SSD+2TB' },
  { name: 'Router WiFi 6 gaming', slug: 'router-wifi-6-gaming', price: 13999, stock: 10, imagen: 'https://placehold.co/600x600?text=Router+WiFi+6' },
  { name: 'Cable Ethernet Cat 8 de 5 m', slug: 'cable-ethernet-cat8-5m', price: 1499, stock: 50, imagen: 'https://placehold.co/600x600?text=Cable+Ethernet+Cat8' },
  { name: 'Iluminación LED RGB para torre', slug: 'iluminacion-led-rgb-torre', price: 2999, stock: 32, imagen: 'https://placehold.co/600x600?text=LED+RGB+torre' },
  { name: 'Refrigeración líquida 240 mm', slug: 'refrigeracion-liquida-240mm', price: 11999, stock: 9, imagen: 'https://placehold.co/600x600?text=Refrigeracion+liquida' },
  { name: 'Tablet gráfica para diseño', slug: 'tablet-grafica-diseno', price: 22999, stock: 8, imagen: 'https://placehold.co/600x600?text=Tablet+grafica' },
  { name: 'Laptop gaming 16" RTX', slug: 'laptop-gaming-16-rtx', price: 89999, stock: 4, imagen: 'https://placehold.co/600x600?text=Laptop+gaming+RTX' },
  { name: 'Soporte para monitor articulado', slug: 'soporte-monitor-articulado', price: 4599, stock: 19, imagen: 'https://placehold.co/600x600?text=Soporte+monitor' },
  { name: 'Kit de limpieza para PC', slug: 'kit-limpieza-pc', price: 1999, stock: 45, imagen: 'https://placehold.co/600x600?text=Kit+limpieza+PC' },
]

const MARCAS = [
  { name: 'Logitech', slug: 'logitech' },
  { name: 'Razer', slug: 'razer' },
  { name: 'Corsair', slug: 'corsair' },
]

const CATEGORIAS = [
  { name: 'Teclados', slug: 'teclados' },
  { name: 'Ratones', slug: 'ratones' },
  { name: 'Componentes', slug: 'componentes' },
  { name: 'Periféricos', slug: 'perifericos' },
  { name: 'Consolas', slug: 'consolas' },
]

const CERTIFICACIONES = [
  { nombre: 'RoHS', descripcion: 'Restricción de sustancias peligrosas' },
  { nombre: 'CE', descripcion: 'Conformidad europea' },
  { nombre: 'FCC', descripcion: 'Comisión Federal de Comunicaciones' },
  { nombre: 'ISO 14001', descripcion: 'Gestión ambiental' },
  { nombre: 'Energy Star', descripcion: 'Eficiencia energética' },
  { nombre: 'EPEAT', descripcion: 'Electrónica sostenible' },
]

async function main() {
  console.log('🌱 Iniciando seed...')

  // 1. Limpiar en orden inverso de dependencias
  await prisma.pago.deleteMany()
  await prisma.articuloPedido.deleteMany()
  await prisma.pedido.deleteMany()
  await prisma.carritoItem.deleteMany()
  await prisma.carrito.deleteMany()
  await prisma.inventario.deleteMany()
  await prisma.productoCategoria.deleteMany()
  await prisma.certificacion.deleteMany()
  await prisma.categoria.deleteMany()
  await prisma.marca.deleteMany()
  await prisma.product.deleteMany()
  await prisma.usuario.deleteMany()

  console.log('🗑️  Datos previos eliminados')

  // 2. Usuarios de prueba (contraseña hasheada con scrypt)
  const USUARIOS = [
    {
      name: 'Administrador',
      email: 'admin@ministore.test',
      password: 'Admin123!',
    },
    {
      name: 'Vendedor',
      email: 'vendedor@ministore.test',
      password: 'Vendedor1$',
    },
    {
      name: 'Cliente',
      email: 'cliente@ministore.test',
      password: 'Cliente2024!',
    },
    {
      name: 'Invitado',
      email: 'invitado@ministore.test',
      password: 'Invitado_99',
    },
  ]

  const usuarios = await Promise.all(
    USUARIOS.map((u) =>
      prisma.usuario.create({
        data: {
          name: u.name,
          email: u.email,
          password: hashPassword(u.password),
        },
      }),
    ),
  )

  const usuarioDemo = usuarios[0]

  // 3. Marcas y categorías (capturamos ids generados)
  const marcas = await Promise.all(
    MARCAS.map((m) => prisma.marca.create({ data: m })),
  )
  const categorias = await Promise.all(
    CATEGORIAS.map((c) => prisma.categoria.create({ data: c })),
  )
  const certificaciones = await Promise.all(
    CERTIFICACIONES.map((c) => prisma.certificacion.create({ data: c })),
  )

  // 4. Productos del catálogo (se recrean en cada seed)
  const productos = await Promise.all(
    PRODUCTOS.map((p) => prisma.product.create({ data: p })),
  )

  // 5. Cada producto: marca rotativa + una categoría
  await Promise.all(
    productos.map((p, i) =>
      prisma.product.update({
        where: { id: p.id },
        data: {
          marcaId: marcas[i % marcas.length].id,
          productoCategorias: {
            create: { categoriaId: categorias[i % categorias.length].id },
          },
        },
      }),
    ),
  )

  // 5. Inventario: ajustes sobre algunos productos
  await Promise.all(
    productos.slice(0, 5).map((p, i) =>
      prisma.inventario.create({
        data: {
          productoId: p.id,
          cantidad: 10 + i * 5,
          motivo: i % 2 === 0 ? 'Reposición inicial' : 'Ajuste de inventario',
        },
      }),
    ),
  )

  // 6. Certificaciones ya creadas en paso 3

  // 7. Carrito del usuario demo con dos ítems
  await prisma.carrito.create({
    data: {
      usuarioId: usuarioDemo.id,
      items: {
        create: [
          {
            productoId: productos[0].id,
            cantidad: 2,
          },
          {
            productoId: productos[1].id,
            cantidad: 1,
          },
        ],
      },
    },
  })

  // 8. Pedido del usuario demo con sus artículos del pedido
  const articulo1 = productos[2]
  const articulo2 = productos[3]
  const total = articulo1.price * 2 + articulo2.price * 1

  const pedido = await prisma.pedido.create({
    data: {
      usuarioId: usuarioDemo.id,
      estado: 'completado',
      total,
      items: {
        create: [
          {
            productoId: articulo1.id,
            cantidad: 2,
            precioUnitario: articulo1.price,
          },
          {
            productoId: articulo2.id,
            cantidad: 1,
            precioUnitario: articulo2.price,
          },
        ],
      },
    },
  })

  // 9. Pago del pedido
  await prisma.pago.create({
    data: {
      pedidoId: pedido.id,
      monto: total,
      metodo: 'tarjeta',
    },
  })

  console.log(`✅ ${marcas.length} marcas creadas`)
  console.log(`✅ ${categorias.length} categorías creadas`)
  console.log(`✅ ${certificaciones.length} certificaciones creadas`)
  console.log(`✅ ${productos.length} productos actualizados (marca + categoría)`)
  console.log(`✅ 5 ajustes de inventario creados`)
  console.log(`✅ 1 carrito con 2 ítems creado`)
  console.log(`✅ 1 pedido con 2 artículos del pedido creado`)
  console.log(`✅ 1 pago creado`)
  console.log('🌱 Seed completado')
}

main()
  .catch((error) => {
    console.error('❌ Error en seed:', error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
