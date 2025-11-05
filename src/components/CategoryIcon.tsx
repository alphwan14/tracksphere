import { Car, Package, Truck, Dog } from 'lucide-react'

interface Props { type: 'vehicles' | 'fleet' | 'parcels' | 'assets' }

export default function CategoryIcon({ type }: Props) {
  const map = {
    vehicles: <Car className="h-5 w-5" />,
    fleet: <Truck className="h-5 w-5" />,
    parcels: <Package className="h-5 w-5" />,
    assets: <Dog className="h-5 w-5" />,
  }
  return map[type]
}



