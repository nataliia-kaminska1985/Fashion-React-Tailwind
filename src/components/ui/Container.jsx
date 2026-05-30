export default function Container({
  children,
  width = "max-w-site",
  className = "",
}) {
  return (
    // 'mx-auto' центрує, 'px-6' дає відступ на мобільних,
    // 'width' приймає вашу ширину, а 'className' дозволяє додати щось своє
    <div className={`mx-auto ${width} ${className}`}>{children}</div>
  );
}
