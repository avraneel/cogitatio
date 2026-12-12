import imgUrl from "../assets/main-logo.svg";
import darkImgUrl from "../assets/main-logo-dark.svg";

export default function Logo() {
  return (
    <picture>
      <source srcSet={imgUrl} media="(prefers-color-scheme: light)" />
      <source srcSet={darkImgUrl} media="(prefers-color-scheme: dark)" />
      <img src={imgUrl} alt="" width={128} height={128} />
    </picture>
  );
}
