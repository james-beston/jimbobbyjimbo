import Image from 'next/image';

export function ImageCaption({
  image,
  alt,
  caption,
}: {
  image: string;
  alt?: string;
  caption: string;
}) {
  return (
    <figure className="mx-auto flex w-full flex-col gap-y-4 lg:w-7/8">
      <div className="relative mx-auto aspect-video w-full">
        <Image
          src={image}
          alt={alt ?? ''}
          fill={true}
          sizes="(max-width: 1280px) 100vw"
          objectFit="cover"
          className="block rounded-md drop-shadow-lg/30 lg:rounded-lg lg:drop-shadow-xl/30"
        />
      </div>
      <figcaption className="text-center text-xs text-zinc-600 dark:text-zinc-400">
        {caption}
      </figcaption>
    </figure>
  );
}
