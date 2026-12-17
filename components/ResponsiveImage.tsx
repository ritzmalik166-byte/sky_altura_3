/* One picture, three crops. Phones (up to 640px wide) load /mobile-images, tablets held upright
   (up to 1100px wide, portrait) load /tablet-images, and everything else loads the desktop file.
   The mobile and tablet files share the desktop file's name; see the image size guide for each crop.
   Pass mobile={false} or tablet={false} when that crop does not exist yet: the desktop file is used instead.
   <picture> uses display: contents, so the <img> lays out as if it were the direct child. */

export const MOBILE_MEDIA = "(max-width: 640px)";
export const TABLET_MEDIA = "(max-width: 1100px) and (orientation: portrait)";

const fileName = (src: string) => src.slice(src.lastIndexOf("/") + 1);

type Props = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  mobile?: boolean;
  tablet?: boolean;
};

export default function ResponsiveImage({ src, alt = "", mobile = true, tablet = true, ...rest }: Props) {
  const name = fileName(src);
  return (
    <picture className="rimg">
      {mobile && <source media={MOBILE_MEDIA} srcSet={`/mobile-images/${name}`} />}
      {tablet && <source media={TABLET_MEDIA} srcSet={`/tablet-images/${name}`} />}
      <img src={src} alt={alt} {...rest} />
    </picture>
  );
}
