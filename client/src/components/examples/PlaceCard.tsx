import { PlaceCard } from '../PlaceCard'
import coffeShopImg from '@assets/generated_images/Modern_coffee_shop_interior_fe3a3e26.png'

export default function PlaceCardExample() {
  const samplePlace = {
    id: 1,
    name: "모던 커피 라운지",
    category: "카페",
    rating: 4.8,
    reviewCount: 234,
    price: "$$",
    distance: 1.2,
    isIndoor: true,
    confidence: 92,
    description: "아늑한 분위기의 모던한 카페입니다",
    image: coffeShopImg
  }

  return (
    <div className="p-8 bg-background max-w-sm">
      <PlaceCard
        place={samplePlace}
        onBook={() => console.log('Book clicked')}
        onSimilar={() => console.log('Similar clicked')}
      />
    </div>
  )
}
