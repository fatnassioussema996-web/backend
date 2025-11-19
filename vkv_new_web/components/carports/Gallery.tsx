import Image from 'next/image';
import { Card } from '@/components/ui/Card';

interface GalleryProps {
  images: string[];
}

export function Gallery({ images }: GalleryProps) {
  const [mainImage, ...thumbnails] = images;

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 lg:col-span-8">
        <Card>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={mainImage}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority
            />
          </div>
        </Card>
      </div>
      <div className="col-span-12 lg:col-span-4">
        <div className="grid grid-cols-2 gap-4">
          {thumbnails.map((thumb, index) => (
            <Card key={index} className="type-thumb">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={thumb}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 16vw"
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}


