/* One picture, three crops. Phones (up to 640px wide) load /mobile-images, tablets held upright
   (up to 1100px wide, portrait) load /tablet-images, and everything else loads the desktop file.
   The mobile and tablet files share the desktop file's name; see the image size guide for each crop.
   <picture> uses display: contents, so the <img> lays out as if it were the direct child. */

export const MOBILE_MEDIA = "(max-width: 640px)";
export const TABLET_MEDIA = "(max-width: 1100px) and (orientation: portrait)";

const fileName = (src: string) => src.slice(src.lastIndexOf("/") + 1);

export default function ResponsiveImage({ src, alt = "", ...rest }: React.ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const name = fileName(src);
  return (
    <picture className="rimg">
      <source media={MOBILE_MEDIA} srcSet={`/mobile-images/${name}`} />
      <source media={TABLET_MEDIA} srcSet={`/tablet-images/${name}`} />
      <img src={src} alt={alt} {...rest} />
    </picture>
  );
}
