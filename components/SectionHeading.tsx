interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  center = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      <h2
        className={`text-2xl font-bold sm:text-3xl lg:text-4xl ${
          light ? 'text-white' : 'text-primary-800'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mx-auto mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${
            light ? 'text-gray-300' : 'text-gray-500'
          }`}
        >
          {subtitle}
        </p>
      )}
      <div
        className={`mx-auto mt-4 h-1 w-16 rounded-full ${
          light ? 'bg-accent-400' : 'bg-accent-500'
        } ${center ? '' : 'mx-0'}`}
      />
    </div>
  );
}
