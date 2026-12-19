import {
  IconPackage,
  IconKeyboard,
  IconMouse,
  IconHeadphones,
  IconCpu,
  IconMemory,
  IconBattery,
  IconBuilding,
  IconDesk,
  IconDice,
  IconUsb,
  IconWifi,
  IconTable,
  IconApps,
} from '@tabler/icons-react'

const ICONOS_POR_SLUG: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'teclado-mecanico-rgb': IconKeyboard,
  'raton-gaming-inalambrico': IconMouse,
  'auriculares-cancelacion-ruido': IconHeadphones,
  'monitor-27-165hz': IconPackage,
  'tarjeta-grafica-rtx-4060': IconPackage,
  'procesador-ryzen-5-7600': IconCpu,
  'placa-base-b650': IconPackage,
  'memoria-ram-ddr5-16gb': IconMemory,
  'ssd-nvme-1tb': IconPackage,
  'fuente-alimentacion-750w': IconBattery,
  'torre-gaming-cristal-templado': IconBuilding,
  'silla-gaming-ergonomica': IconPackage,
  'escritorio-gaming-120cm': IconDesk,
  'mousepad-xl-extendido': IconMouse,
  'controlador-inalambrico': IconPackage,
  'consola-portatil-gaming': IconPackage,
  'juego-mesa-estrategico': IconDice,
  'auriculares-gaming-7-1': IconHeadphones,
  'webcam-1080p-microfono': IconPackage,
  'microfono-usb-condensador': IconPackage,
  'hub-usb-c-8-puertos': IconUsb,
  'disco-externo-ssd-2tb': IconPackage,
  'router-wifi-6-gaming': IconWifi,
  'cable-ethernet-cat8-5m': IconUsb,
  'iluminacion-led-rgb-torre': IconPackage,
  'refrigeracion-liquida-240mm': IconPackage,
  'tablet-grafica-diseno': IconTable,
  'laptop-gaming-16-rtx': IconApps,
  'soporte-monitor-articulado': IconPackage,
  'kit-limpieza-pc': IconPackage,
}

export function IconoProducto({
  slug,
  size = 48,
  className,
}: {
  slug: string
  size?: number
  className?: string
}) {
  const Icon = ICONOS_POR_SLUG[slug] ?? IconPackage
  return <Icon size={size} className={className} />
}
