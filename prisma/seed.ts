import 'dotenv/config'
import { hashPassword } from '../src/lib/cripto'
import { prisma } from '../src/lib/prisma'

const PRODUCTOS = [
  { name: 'Teclado mecánico RGB', slug: 'teclado-mecanico-rgb', price: 8999, stock: 18 },
  { name: 'Ratón gaming inalámbrico', slug: 'raton-gaming-inalambrico', price: 6499, stock: 24 },
  { name: 'Auriculares con cancelación de ruido', slug: 'auriculares-cancelacion-ruido', price: 12999, stock: 12 },
  { name: 'Monitor 27" 165 Hz', slug: 'monitor-27-165hz', price: 24999, stock: 9 },
  { name: 'Tarjeta gráfica RTX 4060', slug: 'tarjeta-grafica-rtx-4060', price: 32999, stock: 6 },
  { name: 'Procesador Ryzen 5 7600', slug: 'procesador-ryzen-5-7600', price: 21999, stock: 8 },
  { name: 'Placa base B650', slug: 'placa-base-b650', price: 15999, stock: 10 },
  { name: 'Memoria RAM DDR5 16 GB', slug: 'memoria-ram-ddr5-16gb', price: 6999, stock: 30 },
  { name: 'SSD NVMe 1 TB', slug: 'ssd-nvme-1tb', price: 8999, stock: 20 },
  { name: 'Fuente de alimentación 750 W', slug: 'fuente-alimentacion-750w', price: 10999, stock: 14 },
  { name: 'Torre gaming con cristal templado', slug: 'torre-gaming-cristal-templado', price: 7999, stock: 15 },
  { name: 'Silla gaming ergonómica', slug: 'silla-gaming-ergonomica', price: 19999, stock: 7 },
  { name: 'Escritorio gaming 120 cm', slug: 'escritorio-gaming-120cm', price: 14999, stock: 11 },
  { name: 'Mousepad XL extendido', slug: 'mousepad-xl-extendido', price: 2499, stock: 40 },
  { name: 'Controlador inalámbrico', slug: 'controlador-inalambrico', price: 5499, stock: 22 },
  { name: 'Consola portátil gaming', slug: 'consola-portatil-gaming', price: 39999, stock: 5 },
  { name: 'Juego de mesa estratégico', slug: 'juego-mesa-estrategico', price: 3999, stock: 25 },
  { name: 'Auriculares gaming 7.1', slug: 'auriculares-gaming-7-1', price: 8999, stock: 17 },
  { name: 'Webcam 1080p con micrófono', slug: 'webcam-1080p-microfono', price: 4999, stock: 28 },
  { name: 'Micrófono USB condensador', slug: 'microfono-usb-condensador', price: 7499, stock: 13 },
  { name: 'Hub USB-C 8 puertos', slug: 'hub-usb-c-8-puertos', price: 3499, stock: 35 },
  { name: 'Disco externo SSD 2 TB', slug: 'disco-externo-ssd-2tb', price: 17999, stock: 12 },
  { name: 'Router WiFi 6 gaming', slug: 'router-wifi-6-gaming', price: 13999, stock: 10 },
  { name: 'Cable Ethernet Cat 8 de 5 m', slug: 'cable-ethernet-cat8-5m', price: 1499, stock: 50 },
  { name: 'Iluminación LED RGB para torre', slug: 'iluminacion-led-rgb-torre', price: 2999, stock: 32 },
  { name: 'Refrigeración líquida 240 mm', slug: 'refrigeracion-liquida-240mm', price: 11999, stock: 9 },
  { name: 'Tablet gráfica para diseño', slug: 'tablet-grafica-diseno', price: 22999, stock: 8 },
  { name: 'Laptop gaming 16" RTX', slug: 'laptop-gaming-16-rtx', price: 89999, stock: 4 },
  { name: 'Soporte para monitor articulado', slug: 'soporte-monitor-articulado', price: 4599, stock: 19 },
  { name: 'Kit de limpieza para PC', slug: 'kit-limpieza-pc', price: 1999, stock: 45 },
]

const MARCAS = [
  { name: 'Logitech', slug: 'logitech' },
  { name: 'Razer', slug: 'razer' },
  { name: 'Corsair', slug: 'corsair' },
  { name: 'ASUS', slug: 'asus' },
  { name: 'Samsung', slug: 'samsung' },
  { name: 'HyperX', slug: 'hyperx' },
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

  // 2. Usuarios demo (contraseña hasheada con scrypt)
  const usuarioDemo = await prisma.usuario.create({
    data: {
      name: 'Usuario Demo',
      email: 'demo@ministore.test',
      password: hashPassword('ministore-demo-1'),
    },
  })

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
