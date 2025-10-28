import styles from "./btn.module.css";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  fontSize?: number | string;
  textColor?: string;
  bgColor?: string;
  width?:string;
  height?:string;
  fontWeight?:string;
};

export default function Button({
  className = "",
  fontSize,
  textColor,
  bgColor,
  style,
  width,
  height,
  fontWeight,
  ...rest
}: ButtonProps) {
  const computedStyle: React.CSSProperties = {
    fontSize: typeof fontSize === "number" ? `${fontSize}px` : fontSize,
    color: textColor,
    backgroundColor: bgColor,
    width:width,
    height:height,
    fontWeight:fontWeight
  };

  return (
    <button
      className={`${styles.btn}${className ? " " + className : ""}`}
      style={computedStyle}
      {...rest}
    />
  );
}
