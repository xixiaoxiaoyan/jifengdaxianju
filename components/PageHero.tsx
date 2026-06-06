interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export default function PageHero({ title, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <section className="gradient-mesh relative pt-28 pb-16 sm:pt-32 sm:pb-20">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/5" />
        <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-white/5" />
        <div className="absolute right-1/3 top-1/4 h-20 w-20 rounded-full bg-accent-500/10" />
      </div>

      <div className="container-custom relative px-4 sm:px-6 lg:px-8">
        {breadcrumbs && (
          <nav className="mb-4 flex items-center gap-2 text-sm text-gray-300">
            <a href="/" className="transition-colors hover:text-white">
              首页
            </a>
            {breadcrumbs.map((item, i) => (
              <span key={i} className="flex items-center gap-2">
                <span>/</span>
                {item.href ? (
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                ) : (
                  <span className="text-accent-400">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
