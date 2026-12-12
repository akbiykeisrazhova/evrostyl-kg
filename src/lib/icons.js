import { Layers, PaintBucket, Package, Hammer, Square, Snowflake, Droplets, Wrench } from 'lucide-react'

const MAP = {
  putty: Layers,
  paints: PaintBucket,
  cement: Package,
  profiles: Hammer,
  drywall: Square,
  insulation: Snowflake,
  glue: Droplets,
  other: Wrench,
}

export function categoryIcon(slug) {
  return MAP[slug] || Package
}
