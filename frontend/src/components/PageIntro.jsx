export default function PageIntro({ title, description }) {
  return (
    <section className="border-b border-line bg-surface">
      <div className="shell py-14 md:py-20">
        <h1 className="max-w-[24ch] text-[2rem] md:text-[2.625rem]">{title}</h1>
        <p className="mt-4 max-w-[62ch] text-lg text-muted">{description}</p>
      </div>
    </section>
  )
}
