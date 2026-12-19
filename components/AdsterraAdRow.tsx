import AdsterraBanner from "./AdsterraBanner";

export default function AdsterraAdRow({
  count = 4,
  showAll = false,
  className = "",
}: {
  count?: 3 | 4;
  showAll?: boolean;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label="Sponsored advertisements"
      className={`adsterra-ad-grid adsterra-ad-grid-${count} my-8 ${showAll ? "adsterra-ad-grid-show-all" : ""} ${className}`}
    >
      {Array.from({ length: count }, (_, slot) => (
        <div key={slot} className="adsterra-ad-grid-item">
          <AdsterraBanner size="300x250" />
        </div>
      ))}
    </div>
  );
}
